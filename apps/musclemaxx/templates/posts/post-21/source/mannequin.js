import * as THREE from 'three';
import { accent } from './palette.js';

const up = new THREE.Vector3(0, 1, 0);
const v = (x, y, z) => new THREE.Vector3(x, y, z);
const capsule = (radius, length) => new THREE.CapsuleGeometry(radius, length, 12, 40);
const sphere = new THREE.SphereGeometry(1, 48, 32);
const paint = (color, roughness = 0.50) => new THREE.MeshPhysicalMaterial({
  color, roughness, clearcoat: 0.28, clearcoatRoughness: 0.35,
});

export function createMannequin() {
  const group = new THREE.Group();
  const white = paint(0xe9eff7, 0.43);
  const inset = paint(0xb1b9c7);
  const pinWhite = paint(0xe3e9f2);
  const armPaint = paint(accent, 0.49);
  const armInset = paint(new THREE.Color(accent).multiplyScalar(.65));
  const armPin = paint(accent);

  function mesh(geometry, material) {
    const object = new THREE.Mesh(geometry, material);
    group.add(object);
    return object;
  }
  function oval(material, size) {
    const object = mesh(sphere, material);
    object.scale.set(...size);
    return object;
  }
  function hinge(radius, rim, cap) {
    const ring = mesh(new THREE.TorusGeometry(radius * 0.82, radius * 0.12, 12, 40), rim);
    const center = oval(cap, [radius * 0.71, 0.015, radius * 0.71]);
    return { ring, center };
  }
  function placeHinge(pin, point, normal, offset) {
    pin.ring.position.copy(point).addScaledVector(normal, offset);
    pin.center.position.copy(pin.ring.position).addScaledVector(normal, -0.005);
    pin.ring.quaternion.setFromUnitVectors(v(0, 0, 1), normal);
    pin.center.quaternion.setFromUnitVectors(up, normal);
  }
  function span(object, start, end) {
    const direction = end.clone().sub(start);
    object.position.copy(start).addScaledVector(direction, 0.5);
    object.quaternion.setFromUnitVectors(up, direction.normalize());
  }

  const torsoProfile = new THREE.SplineCurve([
    new THREE.Vector2(0, -.83), new THREE.Vector2(.16, -.73),
    new THREE.Vector2(.205, -.52), new THREE.Vector2(.247, -.23),
    new THREE.Vector2(.302, .08), new THREE.Vector2(.28, .31),
    new THREE.Vector2(.196, .49), new THREE.Vector2(0, .58),
  ]).getPoints(54);
  const torsoGeometry = new THREE.LatheGeometry(torsoProfile, 56);
  torsoGeometry.rotateZ(-Math.PI / 2);
  const chestMaterial = white.clone();
  chestMaterial.vertexColors = true;
  const whiteColor = new THREE.Color(0xffffff);
  const accentColor = new THREE.Color(accent);
  const colors = [];
  const positions = torsoGeometry.attributes.position;
  for (let i = 0; i < positions.count; i++) {
    const x = positions.getX(i), y = positions.getY(i);
    const highlight = THREE.MathUtils.smoothstep(y, .015, .27) * Math.exp(-((x - .04) ** 2) * 6);
    colors.push(...whiteColor.clone().lerp(accentColor, highlight * .88).toArray());
  }
  torsoGeometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  const chest = mesh(torsoGeometry, chestMaterial);
  chest.scale.z = 1.21;

  const waist = oval(white, [0.27, 0.205, 0.294]);
  const collar = oval(white, [0.265, 0.163, 0.208]);
  const headGeometry = capsule(.246, .228);
  headGeometry.rotateZ(-Math.PI / 2);
  const head = mesh(headGeometry, white);
  head.scale.set(1.04, .98, 1.01);
  const arms = [-1, 1].map(sign => ({
    sign,
    socket: oval(white, [0.157, 0.149, 0.104]),
    upper: mesh(capsule(0.116, 0.596), armPaint),
    lower: mesh(capsule(0.100, 0.54), armPaint),
    hand: oval(armPaint, [0.160, 0.102, 0.122]),
    shoulderPin: hinge(0.078, armInset, armPin),
    elbowPin: hinge(0.066, armInset, armPin),
    thigh: mesh(capsule(0.137, 0.62), white),
    shin: mesh(capsule(0.120, 0.596), white),
    kneePin: hinge(0.055, inset, pinWhite),
    hipPin: hinge(0.074, inset, pinWhite),
    foot: oval(white, [0.104, 0.157, 0.095]),
  }));

  function armElbow(shoulder, wrist, sign, style) {
    const delta = wrist.clone().sub(shoulder);
    const distance = delta.length();
    const axis = delta.normalize();
    const along = (0.665 ** 2 - 0.641 ** 2 + distance ** 2) / (2 * distance);
    const bend = v(-1, 0, sign * (style === 'archer' ? 0.19 : 0.39));
    if (style === 'tucked') bend.set(-1.1, 0.24, sign * 0.46);
    bend.addScaledVector(axis, -bend.dot(axis)).normalize();
    return shoulder.clone().addScaledVector(axis, along)
      .addScaledVector(bend, Math.sqrt(Math.max(0, 0.665 ** 2 - along ** 2)));
  }

  function pose(height, style = 'standard', shift = 0, tremor = 0) {
    const pitch = THREE.MathUtils.lerp(0.093, style === 'archer' ? 0.397 : style === 'one-arm' ? 0.478 : 0.46, height);
    const lean = style === 'archer' ? shift * (0.10 + (1 - height) * 0.37)
      : style === 'one-arm' ? 0.24 : 0;
    const f = v(Math.cos(pitch), Math.sin(pitch), lean / 2.65);
    const n = v(-Math.sin(pitch), Math.cos(pitch), 0);
    const origin = v(-1.74, 0.215, 0);
    const point = (distance, rise = 0, side = 0) => origin.clone()
      .addScaledVector(f, distance).addScaledVector(n, rise).add(v(0, 0, side));
    for (const [mesh, distance, rise] of [
      [waist, 1.55, 0], [chest, 2.52, 0.063],
      [collar, 2.88, 0.087], [head, 3.20, 0.125],
    ]) {
      mesh.position.copy(point(distance, rise + tremor));
      mesh.rotation.set(0, -lean * 0.27, pitch * (mesh === head ? 0.78 : 1));
    }

    for (const arm of arms) {
      const { sign } = arm;
      const outside = v(0, 0, sign);
      const shoulder = point(2.57, 0.036 + tremor, sign * 0.356);
      const wide = style === 'archer' ? 0.98 : style === 'diamond' ? 0.115 : 0.41;
      const tucked = style === 'one-arm' && sign === -1;
      const wrist = tucked ? point(2.0, 0.33, -0.13)
        : v(style === 'archer' ? 0.80 : 0.77, 0.109, sign * (style === 'one-arm' ? 0.27 : wide));
      const elbow = armElbow(shoulder, wrist, sign, tucked ? 'tucked' : style);
      arm.socket.position.copy(shoulder).addScaledVector(outside, -0.026);
      span(arm.upper, shoulder, elbow);
      span(arm.lower, elbow, wrist);
      arm.hand.position.copy(wrist).add(v(tucked ? -0.02 : 0.065, tucked ? 0.01 : -0.013, 0));
      arm.hand.rotation.z = tucked ? 0.48 : 0;
      placeHinge(arm.shoulderPin, shoulder, outside, 0.117);
      placeHinge(arm.elbowPin, elbow, outside, 0.112);
      const ankle = point(0, 0, sign * 0.16);
      const knee = point(0.76, 0, sign * 0.172);
      const hip = point(1.50, 0, sign * 0.196);
      span(arm.thigh, knee, hip);
      span(arm.shin, ankle, knee);
      arm.foot.position.set(-1.76, 0.148, sign * 0.16);
      arm.foot.rotation.z = -0.27;
      placeHinge(arm.kneePin, knee, outside, 0.134);
      placeHinge(arm.hipPin, hip, outside, 0.112);
    }
  }
  function stand(t, action) {
    const flex = action === 'flex' ? THREE.MathUtils.smoothstep(t, 13.13, 13.75) : 0;
    const rub = action === 'sore' ? THREE.MathUtils.smoothstep(t, 7.52, 8.20) : 0;
    const sway = Math.sin(t * 2.3) * .045;
    waist.position.set(0, 1.40, 0);
    chest.position.set(0, 2.12, sway);
    collar.position.set(0, 2.48, sway);
    head.position.set(-.02, 2.91, sway + .03);
    for (const object of [waist, chest, collar, head]) object.rotation.set(0, 0, Math.PI / 2);
    head.rotation.x = sway * 5 + .14;
    for (const arm of arms) {
      const { sign } = arm;
      const shoulder = v(0, 2.40, sign * .355 + sway);
      const elbow = v(-.03, 1.83 + flex * .20, sign * (.44 + flex * .64));
      const wrist = v(-.08, 1.25 + flex * 1.40, sign * (.47 + flex * .25));
      if (sign === 1) {
        elbow.lerp(v(-.22, 1.97, .42), rub);
        wrist.lerp(v(-.37, 2.32, -.11), rub);
      }
      if (action === 'clasp') {
        const swing = .055*Math.sin(t*7);
        elbow.set(-.12,1.86,sign*.64);
        wrist.set(-.33,2.10+swing,sign*(.10+.12*THREE.MathUtils.smoothstep(t,.47,.70)));
      }
      if (action === 'hands') {
        elbow.x -= .14;
        elbow.z += sign * .20;
        wrist.set(-.25, 1.43 + .11*Math.sin(t*4+sign), sign * (sign < 0 ? .60 : .26));
      }
      const hip = v(0, 1.38, sign * .17);
      const knee = v(.02, .66, sign * .21);
      const ankle = v(0, .15, sign * .24);
      arm.socket.position.copy(shoulder);
      span(arm.upper, shoulder, elbow);
      span(arm.lower, elbow, wrist);
      arm.hand.position.copy(wrist);
      arm.hand.rotation.z = Math.PI / 2 + flex;
      placeHinge(arm.shoulderPin, shoulder, v(-1, 0, 0), .112);
      placeHinge(arm.elbowPin, elbow, v(-1, 0, 0), .096);
      placeHinge(arm.hipPin, hip, v(-1, 0, 0), .169);
      placeHinge(arm.kneePin, knee, v(-1, 0, 0), .13);
      span(arm.thigh, knee, hip);
      span(arm.shin, ankle, knee);
      arm.foot.position.copy(ankle);
      arm.foot.rotation.z = 0;
    }
  }
  function hang(pull, sway, style, time) {
    const shoulderY = 2.18 + Math.min(1,pull)*1.10 + Math.max(0,pull-1)*1.75;
    const above = THREE.MathUtils.smoothstep(pull,1,1.75);
    const oneArm = style === 'one-arm';
    // The bar is at x=0. Keep the head behind it until the upper body clears it.
    const approach = THREE.MathUtils.smoothstep(pull,.10,.78);
    const turnover = THREE.MathUtils.smoothstep(pull,1.21,1.72);
    const drift = .34 + .16*approach + sway*.48 - turnover*.27;
    const pitch = .045 + Math.min(1,pull)*.14 - above*.27;
    waist.position.set(drift+.07, shoulderY-.99, .025);
    chest.position.set(drift, shoulderY-.26, 0);
    collar.position.set(drift-.01, shoulderY+.08, 0);
    head.position.set(drift-.045, shoulderY+.49, oneArm?.13:.02);
    for (const object of [waist,chest,collar,head]) object.rotation.set(0,0,Math.PI/2+pitch);
    for (const arm of arms) {
      const {sign} = arm;
      const shoulder = v(drift,shoulderY-(oneArm&&sign===-1?.15:0),sign*.34+(oneArm?.12:0));
      const release = oneArm && sign===-1;
      const wrist = release ? v(drift-.10,shoulderY-1.02,-.46) : v(-.025,3.467,sign*(oneArm?.34:.52));
      const delta = wrist.clone().sub(shoulder);
      const distance = delta.length();
      const axis = delta.normalize();
      const bend = v(.44+above*.30,-.53,sign*(.73-above*.29));
      bend.addScaledVector(axis,-axis.dot(bend)).normalize();
      const along = (distance*distance + .665*.665 - .641*.641)/(2*distance);
      const elbow = shoulder.clone().addScaledVector(axis,along)
        .addScaledVector(bend,Math.sqrt(Math.max(0,.665*.665-along*along)));
      arm.socket.position.copy(shoulder);
      span(arm.upper,shoulder,elbow);
      span(arm.lower,elbow,wrist);
      arm.hand.position.copy(wrist);
      arm.hand.rotation.z = Math.PI/2;
      placeHinge(arm.shoulderPin,shoulder,v(-1,0,0),.115);
      placeHinge(arm.elbowPin,elbow,v(-1,0,0),.095);
      const swing = .10*Math.sin(time*3.6+sign*.28) + .11*approach;
      const hip = v(drift+.085,shoulderY-.99,sign*.17);
      const knee = v(drift-.16+swing-above*.16,shoulderY-1.65+above*.09+approach*.06,sign*.175);
      const ankle = v(drift+.24+swing-above*.11,shoulderY-2.24+above*.21+approach*.12,sign*.14);
      span(arm.thigh,knee,hip);
      span(arm.shin,ankle,knee);
      arm.foot.position.copy(ankle);
      arm.foot.rotation.z = -.25;
      placeHinge(arm.hipPin,hip,v(-1,0,0),.16);
      placeHinge(arm.kneePin,knee,v(-1,0,0),.12);
    }
  }
  function exercise(name, depth, time) {
    if(name==='burpee'){
      const cycle=[['stand',0],['burpee-low',.90],['burpee-floor',.7],['burpee-low',.92],['jump',.85],['stand',0]];
      const stage=depth*(cycle.length-1);
      const i=Math.min(cycle.length-2,Math.floor(stage));
      const f=THREE.MathUtils.smoothstep(stage-i,0,1);
      exercise(...cycle[i],time);
      const state=group.children.map(mesh=>[mesh.position.clone(),mesh.quaternion.clone(),mesh.scale.clone()]);
      exercise(...cycle[i+1],time);
      group.children.forEach((mesh,index)=>{
        mesh.position.lerp(state[index][0],1-f);
        mesh.quaternion.slerp(state[index][1],1-f);
        mesh.scale.lerp(state[index][2],1-f);
      });
      for(const limb of arms){
        const shoulder=limb.socket.position.clone();
        const elbow=limb.upper.position.clone().multiplyScalar(2).sub(shoulder);
        const wrist=limb.lower.position.clone().multiplyScalar(2).sub(elbow);
        const ankle=limb.foot.position.clone();
        const knee=limb.shin.position.clone().multiplyScalar(2).sub(ankle);
        const hip=limb.thigh.position.clone().multiplyScalar(2).sub(knee);
        for(const [bone,start,end,length,overlap] of [
          [limb.upper,shoulder,elbow,.828,.165],
          [limb.lower,elbow,wrist,.740,.148],
          [limb.thigh,hip,knee,.894,.194],
          [limb.shin,knee,ankle,.836,.17]
        ]){
          if(start.distanceToSquared(end)<.0001)continue;
          span(bone,start,end);
          bone.scale.y=(start.distanceTo(end)+overlap)/length;
        }
      }
      return;
    }
    if(name==='bed'){
      pose(.03);
      group.position.y=.61;
      return;
    }
    if(name==='l-sit'||name==='v-sit'){
      stand(time,'neutral');
      const angle=name==='v-sit'?(.77+.13*depth):.05;
      const hipY=.28;
      for(const [part,y] of [[waist,0],[chest,.62],[collar,.96],[head,1.33]]){
        part.position.set(.15+y*.35,hipY+y,0);
        part.rotation.z=1.24;
      }
      for(const arm of arms){
        const {sign}=arm;
        const hip=v(.14,hipY,sign*.16),knee=v(.14-.68*Math.cos(angle),hipY+.68*Math.sin(angle),sign*.17);
        const ankle=v(.14-1.35*Math.cos(angle),hipY+1.35*Math.sin(angle),sign*.17);
        const shoulder=v(.47,1.16,sign*.34),elbow=v(.39,.57,sign*.35),wrist=v(.30,.11,sign*.36);
        arm.socket.position.copy(shoulder);
        span(arm.upper,shoulder,elbow);span(arm.lower,elbow,wrist);
        span(arm.thigh,hip,knee);span(arm.shin,knee,ankle);
        arm.hand.position.copy(wrist);arm.hand.rotation.z=0;arm.foot.position.copy(ankle);
        placeHinge(arm.kneePin,knee,v(0,0,sign),.13);
        placeHinge(arm.hipPin,hip,v(0,0,sign),.13);
        placeHinge(arm.shoulderPin,shoulder,v(0,0,sign),.11);
        placeHinge(arm.elbowPin,elbow,v(0,0,sign),.10);
      }
      return;
    }
    for(const arm of arms){arm.upper.scale.y=1;arm.thigh.scale.y=1;arm.shin.scale.y=1;}
    if(name==='archer'||name==='one-floor'){pose(depth,name==='archer'?'archer':'one-arm',Math.sin(time*5.8));return;}
    if (name==='push'||name==='burpee-floor') { pose(depth); return; }
    if(['plank','planche','tuck'].includes(name)){
      const forearm=name==='plank';
      const tuck=name==='tuck';
      const height=forearm?.50:tuck?.72:.85;
      const pitch=forearm?.11:tuck?-.19:0;
      pose(.25);
      const bodyPoint=(x,dy=0,z=0)=>v(x,height+pitch*x+dy,z);
      for(const [part,x,y] of [[waist,-.22,0],[chest,.55,.07],[collar,1.0,.11],[head,1.37,.19]]){
        part.position.copy(bodyPoint(x,y));
        part.rotation.z=pitch;
      }
      for(const arm of arms){
        const {sign}=arm, outside=v(0,0,sign);
        const shoulder=bodyPoint(.59,.07,sign*.34);
        const elbow=v(.57+(tuck?.11:0),forearm?.15:.44,sign*.41);
        const wrist=v(forearm?1.18:.91,.12,sign*.42);
        const hip=bodyPoint(-.24,0,sign*.18);
        const knee=tuck?v(.18,.49,sign*.23):bodyPoint(-1.01,-.06,sign*.17);
        const ankle=tuck?v(-.41,.40,sign*.24):bodyPoint(-1.75,forearm?-.17:-.07,sign*.17);
        arm.socket.position.copy(shoulder);
        span(arm.upper,shoulder,elbow);span(arm.lower,elbow,wrist);
        arm.upper.scale.y=(shoulder.distanceTo(elbow)+.18)/.828;
        span(arm.thigh,hip,knee);span(arm.shin,knee,ankle);
        arm.hand.position.copy(wrist);arm.hand.rotation.z=0;
        arm.foot.position.copy(ankle);arm.foot.rotation.z=-.35;
        for(const [pin,position,offset] of [[arm.shoulderPin,shoulder,.113],[arm.elbowPin,elbow,.109],[arm.hipPin,hip,.131],[arm.kneePin,knee,.131]])placeHinge(pin,position,outside,offset);
      }
      return;
    }
    const desk=name==='desk';
    if(desk)name='wall';
    for(const arm of arms){arm.upper.scale.y=1;arm.thigh.scale.y=1;arm.shin.scale.y=1;}
    if(name==='hands'){stand(time,'hands');return;}
    if (name==='stand') { stand(time,'neutral'); return; }
    if (name==='sore'||name==='flex') { stand(name==='sore'?9.5:17,name); return; }
    const pistol=name.startsWith('pistol')||name==='wall-one';
    const squat=pistol||name==='split'||name==='squat'||name==='chair'||name==='wall' || name==='burpee-low';
    const wall=name.startsWith('wall');
    const dip=name==='dip';
    const pike=name==='pike'||name==='box-pike';
    const upside=name==='handstand'||pike;
    const jump=name==='jump' ? .60*depth : name==='step' ? .35 : 0;
    const hipY=squat?1.4-(wall?.83:.80)*depth:dip?1.55-.47*depth:upside?2.10-.24*depth:1.4+jump;
    const offset=squat ? .42*depth : 0;
    const lean=squat&&(!wall||desk)?.40*depth:dip?.29*depth:0;
    const forward=name==='leg-raise'?depth:0;
    const trunk=v(offset,hipY,0);
    const axis=v(-Math.sin(lean),Math.cos(lean),0);
    if(upside)axis.set(pike?-.44:.045,-1,0).normalize();
    const point=(y,z=0)=>trunk.clone().addScaledVector(axis,y).add(v(0,0,z));
    for(const [part,y] of [[waist,0],[chest,.72],[collar,1.05],[head,1.48]]){
      part.position.copy(point(y));
      part.rotation.set(0,0,Math.atan2(axis.y,axis.x));
    }
    for(const arm of arms){
      const {sign}=arm;
      const shoulder=point(1,sign*.34);
      const hip=point(-.03,sign*.17);
      let knee=v(offset+.01,hipY-.72,sign*.20), ankle=v(offset,.14+jump,sign*.22);
      let elbow=shoulder.clone().add(v(-.06,-.58,sign*.09));
      let wrist=elbow.clone().add(v(-.04,-.51,sign*.03));
      if(squat){
        const raised=pistol&&sign===1;
        knee=raised?v(-.43-.16*depth,hipY-.31+.26*depth,.22):v(-.43*depth,.69-.08*depth,sign*.20);
        ankle=raised?v(-.76-.54*depth,hipY-.62+.58*depth,.24):v(.02,.14,sign*.22);
        elbow=shoulder.clone().add(v(-.42,-.39+.24*depth,sign*.05));
        wrist=elbow.clone().add(v(-.37,-.04+.16*depth,sign*.03));
        if(name==='pistol-exit'){
          elbow=shoulder.clone().add(v(-.015,-.57,sign*.09));
          wrist=elbow.clone().add(v(-.015,-.55,sign*.03));
        }
        if(name==='split'){
          knee=sign===1?v(-.68,.57,sign*.18):v(.57,.16+.44*(1-depth),sign*.17);
          ankle=sign===1?v(-.70,.15,sign*.20):v(.97,.14,sign*.19);
          elbow=shoulder.clone().add(v(.01,-.58,sign*.09));
          wrist=elbow.clone().add(v(-.08,-.52,sign*.01));
        }
        if(name==='burpee-low'){elbow=v(-.48,.65,sign*.35);wrist=v(-.75,.14,sign*.40);}
        if(name==='chair'){
          knee.x=-.33; ankle.x=-.27;
          elbow=shoulder.clone().add(v(.04,-.53,sign*.06));
          wrist=knee.clone().add(v(.11,.25,0));
        }
        if(wall){
          if(!raised){knee.x=-.46;ankle.x=knee.x;}
          else {knee.x=-.40;ankle.x=-1.10;knee.y=hipY;ankle.y=hipY+.02;}
          elbow=shoulder.clone().add(v(-.18,-.56,sign*.06));
          wrist=shoulder.clone().add(v(-.08,-1.04,sign*.08));
          if(desk){elbow=shoulder.clone().add(v(-.16,-.34,sign*.03));wrist=v(-.71,1.48,sign*.31);}
        }
      }
      if(name==='squat'){
        knee.z=sign*(.22+.23*depth);
        ankle.z=sign*.40;
      }
      if(dip){
        wrist=v(-.22,1.405,sign*.43);
        const axis=wrist.clone().sub(shoulder);
        const distance=axis.length();
        axis.normalize();
        const bend=v(.96,0,sign*.13);
        bend.addScaledVector(axis,-bend.dot(axis)).normalize();
        const near=Math.min(.665,(distance*distance+.665*.665-.641*.641)/(2*distance));
        elbow=shoulder.clone().addScaledVector(axis,near)
          .addScaledVector(bend,Math.sqrt(Math.max(0,.665*.665-near*near)));
        knee=v(.10,hipY-.69,sign*.19);
        ankle=v(.32+.31*depth,hipY-1.20+.14*depth,sign*.20);
      }
      if(upside){
        knee=pike?v(.48,hipY-.47,sign*.15):v(.22,hipY+.63,sign*.16);
        ankle=pike?v(name==='box-pike'?1.03:.95,name==='box-pike'?.94:.14,sign*.16):v(.54,hipY+1.22,sign*.15);
        elbow=shoulder.clone().add(v(.36*depth,-.36,sign*.10));
        wrist=v(pike?-.80:-.13,.125,sign*.43);
      }
      if(forward){
        knee=v(-.67*forward,hipY-.65*(1-forward),sign*.16);
        ankle=v(-1.26*forward,.14+(hipY-.14)*forward,sign*.17);
      }
      if(name==='step'){
        knee.x-=.31*Math.sin(time*5+sign*1.4); ankle.x-=.38*Math.sin(time*5+sign*1.4);
      }
      if(name==='press'){
        elbow=shoulder.clone().add(v(-.16,-.24+.70*depth,sign*.13));
        wrist=v(-.33,2.12+1.38*depth,sign*.35);
      }
      if(name==='jump'){
        elbow=shoulder.clone().add(v(-.14,.56,sign*.06));
        wrist=elbow.clone().add(v(.06,.46,-sign*.10));
      }
      arm.socket.position.copy(shoulder);
      span(arm.upper,shoulder,elbow);span(arm.lower,elbow,wrist);
      span(arm.thigh,knee,hip);span(arm.shin,ankle,knee);
      if(pike){arm.thigh.scale.y=(knee.distanceTo(hip)+.20)/.894;arm.shin.scale.y=(knee.distanceTo(ankle)+.18)/.836;}
      arm.hand.position.copy(wrist);arm.hand.rotation.z=upside?0:Math.PI/2;
      arm.foot.position.copy(ankle);arm.foot.rotation.z=pistol&&sign===1?-.5:0;
      const outside=v(0,0,sign);
      placeHinge(arm.shoulderPin,shoulder,outside,.111);
      placeHinge(arm.elbowPin,elbow,outside,.103);
      placeHinge(arm.hipPin,hip,outside,.139);
      placeHinge(arm.kneePin,knee,outside,.114);
    }
  }


  function legRaise(mode, amount, time) {
    const angle=mode==='l-hang'?Math.PI/2:1.53*amount;
    for(const arm of arms){
      const {sign}=arm,normal=v(0,0,sign);
      const hip=waist.position.clone().add(v(-.035,-.055,sign*.17));
      const knee=hip.clone().add(v(-.69*Math.sin(angle),-.69*Math.cos(angle),sign*.015));
      const shinAngle=mode==='knee'?angle*(.03+.08*Math.sin(time)):angle;
      const ankle=knee.clone().add(v(-.69*Math.sin(shinAngle),-.69*Math.cos(shinAngle),0));
      span(arm.thigh,hip,knee);
      span(arm.shin,knee,ankle);
      arm.thigh.scale.y=1;
      arm.shin.scale.y=1;
      arm.foot.position.copy(ankle);
      arm.foot.rotation.z=-shinAngle;
      placeHinge(arm.hipPin,hip,normal,.135);
      placeHinge(arm.kneePin,knee,normal,.122);
    }
  }
  const parts = { torso: chest, hips: waist, neck: collar, head, limbs: arms };
  return { group, pose, stand, hang, exercise, legRaise, parts };
}
