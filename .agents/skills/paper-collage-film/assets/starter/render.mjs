// Deterministic local frame capture. Only render user-authorized project files.
import fs from 'node:fs/promises';
import path from 'node:path';
import http from 'node:http';
import { chromium } from 'playwright';

const args=process.argv.slice(2);
if(args.length<2){console.error('Usage: node render.mjs scene.json output-dir [start-sec] [end-sec] [workers]');process.exit(2);}
const [configName,outputName,startArg,endArg,workerArg]=args;
const root=process.cwd(), configPath=path.resolve(root,configName);
if(!configPath.startsWith(root+path.sep))throw Error('Config must be in project folder');
const config=JSON.parse(await fs.readFile(configPath,'utf8'));
const fps=Number(process.env.FPS||config.fps||60), width=Number(process.env.W||config.width||1920),height=Number(process.env.H||config.height||1080);
const t0=Number(startArg||0),t1=Number(endArg||config.duration),workers=Number(workerArg||1);
if(![fps,width,height,t0,t1,workers].every(Number.isFinite)||fps<=0||width<=0||height<=0||t0<0||!(t1>t0)||t1>config.duration||workers<1||workers>8||!Number.isInteger(workers))throw Error('Invalid render bounds');
if(!Array.isArray(config.scenes)||config.scenes.length===0||config.scenes[0].start!==0||config.scenes.some((s,i)=>!(s.start>=0&&s.start<config.duration)||(i>0&&s.start<=config.scenes[i-1].start)||!Array.isArray(s.layers)))throw Error('Invalid scenes');
const output=path.resolve(outputName);await fs.mkdir(output,{recursive:true});
const manifest={config:configName,fps,width,height,duration:config.duration};
const manifestPath=path.join(output,'render-manifest.json');
try{const old=JSON.parse(await fs.readFile(manifestPath,'utf8'));if(JSON.stringify(old)!==JSON.stringify(manifest))throw Error('Output folder has a different render manifest; use a new folder.');}
catch(e){if(e.code==='ENOENT')await fs.writeFile(manifestPath,JSON.stringify(manifest,null,2));else throw e;}
const frames=[];
for(let i=Math.round(t0*fps);i<Math.round(t1*fps);i++)frames.push(i);
const server=http.createServer(async(req,res)=>{
  try{
    const name=decodeURIComponent(new URL(req.url,'http://localhost').pathname).replace(/^\/+/,''), file=path.resolve(root,name||'index.html');
    if(file!==root&&!file.startsWith(root+path.sep)){res.writeHead(403).end();return;}
    const real=await fs.realpath(file);
    if(!real.startsWith(root+path.sep)){res.writeHead(403).end();return;}
    const mime={'.html':'text/html','.mjs':'text/javascript','.js':'text/javascript','.json':'application/json','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.webp':'image/webp'}[path.extname(real)]||'application/octet-stream';
    res.writeHead(200,{'Content-Type':mime});res.end(await fs.readFile(real));
  }catch{if(!res.headersSent)res.writeHead(404);res.end();}
});
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
const url=new URL('http://127.0.0.1:'+server.address().port+'/');
url.searchParams.set('config',path.relative(root,configPath).split(path.sep).join('/'));
url.searchParams.set('width',width);url.searchParams.set('height',height);
const options={headless:true,args:['--disable-dev-shm-usage','--enable-unsafe-swiftshader']};
if(process.env.CHROMIUM_PATH)options.executablePath=process.env.CHROMIUM_PATH;
if(process.env.SOFTWARE_WEBGL==='1')options.args.push('--use-angle=swiftshader');
let completed=0;
try{
  const n=Math.min(workers,frames.length);
  let next=0;
  await Promise.all(Array.from({length:n},async()=>{
    const browser=await chromium.launch(options);
    try{
      const page=await browser.newPage({viewport:{width,height}});
      let error;
      page.on('pageerror',e=>{error=e;});
      page.on('response',r=>{if(r.status()>=400&&!r.url().endsWith('/favicon.ico'))error=Error('Resource failed: '+r.url());});
      await page.goto(url.href);
      await page.waitForFunction(()=>window.ready===true,null,{timeout:60000});
      if(error)throw error;
      while(next<frames.length){
        const i=frames[next++], target=path.join(output,'f'+String(i).padStart(6,'0')+'.jpg');
        if(process.env.RESUME==='1'){
          try{const stat=await fs.stat(target);if(stat.size>100){completed++;continue;}}catch{}
        }
        const data=await page.evaluate(t=>{
          window.renderAt(t);return document.querySelector('canvas').toDataURL('image/jpeg',.94).split(',')[1];
        },i/fps);
        if(error)throw error;
        const tmp=target+'.part';await fs.writeFile(tmp,Buffer.from(data,'base64'));await fs.rename(tmp,target);
        completed++;if(completed%30===0)console.log(completed+'/'+frames.length+' source frames');
      }
    }finally{await browser.close();}
  }));
}finally{server.close();}
console.log('Rendered '+completed+' source frames at '+width+'x'+height+' '+fps+' fps');
