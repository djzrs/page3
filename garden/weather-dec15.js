(() => {
  const temperatures = [-0.9, -1.1, -1.2, -1.8, -1.9, -2.7, -3.3, -3.8, -2.8, -2.3, -2.1, -0.7, -0.8, -0.5, -0.6, -0.6, -1.0, -1.2, -1.2, -1.2, -1.3, -2.5, -2.1, -1.7];
  const section = document.createElement('section');
  section.innerHTML = '<div class="heading"><div><p class="eyebrow">HOURLY TEMPERATURE</p><h2>12 月 15 日天气实况</h2></div><p>阜阳 · 截至 20:00（其后时段为预报）</p></div><p>整点气温最低 -3.8°C，最高 -0.5°C；20 时气温 -1.3°C。实测时段（00—20 时）内阴，0 个整点记录到降水，累计 0.0 mm。</p><div style="overflow-x:auto"><svg viewBox="0 0 800 260" role="img" aria-label="12月15日0时至23时整点气温变化曲线" style="width:100%;min-width:550px;height:auto"></svg></div><p class="note">根据<a href="https://open-meteo.com/">Open-Meteo 历史天气数据</a>（阜阳经纬度）绘制，整点气温为模式观测值，非全天极值。</p>';
  const anchor = document.querySelector('#archive');
  if (anchor) anchor.before(section);
  const svg = section.querySelector('svg'), ns = 'http://www.w3.org/2000/svg';
  function add(name, attrs, text) {
    const node = document.createElementNS(ns, name);
    for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
    if (text !== undefined) node.textContent = text;
    svg.appendChild(node);
  }
    add('line', { x1: 40, y1: 315.0, x2: 770, y2: 315.0, stroke: '#dce5dd' });
    add('text', { x: 8, y: 319.0, fill: '#64776a', 'font-size': 12 }, '0°');
    add('line', { x1: 40, y1: 260.0, x2: 770, y2: 260.0, stroke: '#dce5dd' });
    add('text', { x: 8, y: 264.0, fill: '#64776a', 'font-size': 12 }, '5°');
    add('line', { x1: 40, y1: 205.0, x2: 770, y2: 205.0, stroke: '#dce5dd' });
    add('text', { x: 8, y: 209.0, fill: '#64776a', 'font-size': 12 }, '10°');
    add('line', { x1: 40, y1: 150.0, x2: 770, y2: 150.0, stroke: '#dce5dd' });
    add('text', { x: 8, y: 154.0, fill: '#64776a', 'font-size': 12 }, '15°');
  const pts = [[45.0, 324.9], [77.5, 327.1], [110.0, 328.2], [142.5, 334.8], [175.0, 335.9], [207.5, 344.7], [240.0, 351.3], [272.5, 356.8], [305.0, 345.8], [337.5, 340.3], [370.0, 338.1], [402.5, 322.7], [435.0, 323.8], [467.5, 320.5], [500.0, 321.6], [532.5, 321.6], [565.0, 326.0], [597.5, 328.2], [630.0, 328.2], [662.5, 328.2], [695.0, 329.3], [727.5, 342.5], [760.0, 338.1], [792.5, 333.7]];
  add('polyline', { points: pts.map(p => p.join(',')).join(' '), fill: 'none', stroke: '#e4874d', 'stroke-width': 3 });
  pts.forEach(([x, y], i) => {
    add('circle', { cx: x, cy: y, r: 3, fill: '#e4874d' });
    if (i % 3 === 0 || i === 23) {
      add('text', { x, y: 232, 'text-anchor': 'middle', fill: '#64776a', 'font-size': 12 }, String(i).padStart(2, '0') + ':00');
    }
  });
})();
