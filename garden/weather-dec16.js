(() => {
  const temperatures = [-1.3, -1.4, -1.7, -1.9, -2.2, -2.4, -3.1, -2.3, -2.1, -1.6, -0.8, 0.3, 1.0, 0.9, 0.7, 0.9, 0.9, -0.6, -1.5, -2.0, -2.4, -2.6, -2.9, -3.1];
  const section = document.createElement('section');
  section.innerHTML = '<div class="heading"><div><p class="eyebrow">HOURLY TEMPERATURE</p><h2>12 月 16 日天气实况</h2></div><p>阜阳 · 截至 08:00（其后时段为预报）</p></div><p>整点气温最低 -3.1°C，最高 1.0°C；8 时气温 -2.1°C。实测时段（00—08 时）内阴转多云、阴，1 个整点记录到降水，累计 0.1 mm。</p><div style="overflow-x:auto"><svg viewBox="0 0 800 260" role="img" aria-label="12月16日0时至23时整点气温变化曲线" style="width:100%;min-width:550px;height:auto"></svg></div><p class="note">根据<a href="https://open-meteo.com/">Open-Meteo 历史天气数据</a>（阜阳经纬度）绘制，整点气温为模式观测值，非全天极值。</p>';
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
  const pts = [[45.0, 329.3], [77.5, 330.4], [110.0, 333.7], [142.5, 335.9], [175.0, 339.2], [207.5, 341.4], [240.0, 349.1], [272.5, 340.3], [305.0, 338.1], [337.5, 332.6], [370.0, 323.8], [402.5, 311.7], [435.0, 304.0], [467.5, 305.1], [500.0, 307.3], [532.5, 305.1], [565.0, 305.1], [597.5, 321.6], [630.0, 331.5], [662.5, 337.0], [695.0, 341.4], [727.5, 343.6], [760.0, 346.9], [792.5, 349.1]];
  add('polyline', { points: pts.map(p => p.join(',')).join(' '), fill: 'none', stroke: '#e4874d', 'stroke-width': 3 });
  pts.forEach(([x, y], i) => {
    add('circle', { cx: x, cy: y, r: 3, fill: '#e4874d' });
    if (i % 3 === 0 || i === 23) {
      add('text', { x, y: 232, 'text-anchor': 'middle', fill: '#64776a', 'font-size': 12 }, String(i).padStart(2, '0') + ':00');
    }
  });
})();
