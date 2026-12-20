// Natural Earth artwork only. No downloads, accounts, or remote textures.
(() => {
  const rad = Math.PI / 180;
  const mercator = (lat) => Math.asinh(Math.tan(Math.max(-85.05112878, Math.min(85.05112878, lat)) * rad)) / rad;

  function outlines(features, project) {
    const land = new Path2D();
    for (const feature of features) {
      const { type, coordinates } = feature.geometry;
      const islands = type === 'Polygon' ? [coordinates] : type === 'MultiPolygon' ? coordinates : [];
      for (const rings of islands) {
        for (const ring of rings) {
          if (ring.length < 4) continue;
          ring.forEach(([lon, lat], i) => {
            const [x, y] = project(lon, lat);
            if (i === 0) land.moveTo(x, y); else land.lineTo(x, y);
          });
          land.closePath();
        }
      }
    }
    return land;
  }

  function drawLand(ctx, land, strokeWidth) {
    ctx.fillStyle = '#47766e';
    ctx.strokeStyle = '#8cbab0';
    ctx.lineWidth = strokeWidth;
    ctx.lineJoin = 'round';
    ctx.fill(land, 'evenodd');
    ctx.stroke(land);
  }

  function makeEarth(features) {
    const atlas = document.createElement('canvas');
    const w = atlas.width = 2048, h = atlas.height = 1024;
    const ctx = atlas.getContext('2d');
    const ocean = ctx.createLinearGradient(0, 0, 0, h);
    ocean.addColorStop(0, '#235168');
    ocean.addColorStop(0.45, '#17465d');
    ocean.addColorStop(1, '#1c4254');
    ctx.fillStyle = ocean;
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#316880';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    for (let x = w / 12; x < w; x += w / 12) { ctx.moveTo(x, 0); ctx.lineTo(x, h); }
    for (let y = h / 6; y < h; y += h / 6) { ctx.moveTo(0, y); ctx.lineTo(w, y); }
    ctx.stroke();
    drawLand(ctx, outlines(features, (lon, lat) => [(lon + 180) * w / 360, (90 - lat) * h / 180]), 1.1);
    return atlas;
  }

  function build(features) {
    if (!Array.isArray(features) || features.length === 0) throw new Error('The local Natural Earth geo.json is required.');
    return {
      land: outlines(features, (lon, lat) => [lon, -mercator(lat)]),
      earth: makeEarth(features),
    };
  }

  function drawMap(ctx, land, unit) {
    // Screen-space projection stays in vector coordinates at every zoom.
    ctx.strokeStyle = '#285068';
    ctx.lineWidth = unit * 0.65;
    ctx.beginPath();
    for (let lon = -180; lon <= 180; lon += 15) { ctx.moveTo(lon, -180); ctx.lineTo(lon, 180); }
    for (let lat = -75; lat <= 75; lat += 15) { ctx.moveTo(-180, -mercator(lat)); ctx.lineTo(180, -mercator(lat)); }
    ctx.stroke();
    drawLand(ctx, land, unit * 0.9);
  }

  function softwareGlobe(texture, overlay) {
    const tex = document.createElement('canvas');
    const size = 384;
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = size;
    const ctx = canvas.getContext('2d');
    const pixels = ctx.createImageData(size, size);
    const base = tex.getContext('2d', { willReadFrequently: true });
    tex.width = 1024; tex.height = 512;
    const tw = tex.width, th = tex.height;
    base.drawImage(texture, 0, 0, tw, th);
    const surface = base.getImageData(0, 0, tw, th).data;
    const mask = document.createElement('canvas');
    mask.width = tw; mask.height = th;
    const bands = mask.getContext('2d', { willReadFrequently: true });

    return (target, longitude, latitude, dist, w, h) => {
      bands.clearRect(0, 0, tw, th);
      bands.drawImage(overlay, 0, 0, tw, th);
      const labels = bands.getImageData(0, 0, tw, th).data;
      const tilt = latitude * rad, lon0 = longitude * rad;
      const sin = Math.sin(tilt), cos = Math.cos(tilt);
      for (let py = 0; py < size; py++) {
        const y = 1 - (py + 0.5) * 2 / size;
        for (let px = 0; px < size; px++) {
          const x = (px + 0.5) * 2 / size - 1, square = x * x + y * y;
          const i = (py * size + px) * 4;
          if (square >= 1) { pixels.data[i + 3] = 0; continue; }
          const z = Math.sqrt(1 - square);
          const lon = lon0 + Math.atan2(x, z * cos - y * sin);
          const lat = Math.asin(Math.max(-1, Math.min(1, y * cos + z * sin)));
          const u = ((lon / (2 * Math.PI) + 0.5) % 1 + 1) % 1;
          const v = Math.min(th - 1, Math.max(0, Math.floor((0.5 - lat / Math.PI) * th)));
          const j = (v * tw + Math.floor(u * tw)) * 4;
          const alpha = labels[j + 3] / 255, light = 0.72 + 0.31 * Math.max(0, x * 0.42 + y * 0.38 + z * 0.72);
          for (let c = 0; c < 3; c++) pixels.data[i + c] = (surface[j + c] * (1 - alpha) + labels[j + c] * alpha) * light;
          pixels.data[i + 3] = Math.min(255, (1 - square) * size * 150);
        }
      }
      ctx.putImageData(pixels, 0, 0);
      const r = h / (2 * Math.tan(17 * rad) * Math.sqrt(dist ** 2 - 1));
      const aura = target.createRadialGradient(w / 2, h / 2, r * 0.91, w / 2, h / 2, r * 1.11);
      aura.addColorStop(0, 'rgba(52,170,225,0)');
      aura.addColorStop(0.42, 'rgba(64,201,249,.5)');
      aura.addColorStop(1, 'rgba(50,141,232,0)');
      target.fillStyle = aura;
      target.fillRect(w / 2 - r * 1.11, h / 2 - r * 1.11, r * 2.22, r * 2.22);
      target.drawImage(canvas, w / 2 - r, h / 2 - r, r * 2, r * 2);
    };
  }
  window.OfflineGeo = { build, drawMap, softwareGlobe };
})();
