(() => {
  const temperatures = [-0.0, -0.2, -0.5, -0.6, -1.3, -1.5, -1.7, -2.0, -1.8, -0.8, 0.5, 1.5, 2.3, 2.7, 3.0, 3.0, 2.7, 1.3, -0.1, -1.1, -1.6, -2.2, -2.6, -2.5];
  const section = document.createElement('section');
  section.innerHTML = '<div class="heading"><div><p class="eyebrow">HOURLY TEMPERATURE</p><h2>12 月 19 日天气实况</h2></div><p>阜阳 · 截至 08:00（其后时段为预报）</p></div><p>整点气温最低 -2.6°C，最高 3.0°C；8 时气温 -1.8°C。实测时段（00—08 时）内阴，0 个整点记录到降水，累计 0.0 mm。</p><div style="overflow-x:auto"><svg viewBox="0 0 800 260" role="img" aria-label="12月19日0时至23时整点气温变化曲线" style="width:100%;min-width:550px;height:auto"></svg></div><p class="note">根据<a href="https://open-meteo.com/">Open-Meteo 历史天气数据</a>（阜阳经纬度）绘制，整点气温为模式观测值，非全天极值。</p>';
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
  const pts = [[45.0, 315.0], [77.5, 317.2], [110.0, 320.5], [142.5, 321.6], [175.0, 329.3], [207.5, 331.5], [240.0, 333.7], [272.5, 337.0], [305.0, 334.8], [337.5, 323.8], [370.0, 309.5], [402.5, 298.5], [435.0, 289.7], [467.5, 285.3], [500.0, 282.0], [532.5, 282.0], [565.0, 285.3], [597.5, 300.7], [630.0, 316.1], [662.5, 327.1], [695.0, 332.6], [727.5, 339.2], [760.0, 343.6], [792.5, 342.5]];
  add('polyline', { points: pts.map(p => p.join(',')).join(' '), fill: 'none', stroke: '#e4874d', 'stroke-width': 3 });
  pts.forEach(([x, y], i) => {
    add('circle', { cx: x, cy: y, r: 3, fill: '#e4874d' });
    if (i % 3 === 0 || i === 23) {
      add('text', { x, y: 232, 'text-anchor': 'middle', fill: '#64776a', 'font-size': 12 }, String(i).padStart(2, '0') + ':00');
    }
  });
})();
