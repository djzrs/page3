(() => {
  const temperatures = [1.2, -0.0, 0.2, 0.3, 0.9, 1.1, 1.0, 1.0, 0.9, 1.0, 1.2, 1.4, 1.5, 1.7, 1.2, 1.0, 0.8, 0.5, -0.1, -0.3, -0.3, -0.3, -0.3, -0.3];
  const section = document.createElement('section');
  section.innerHTML = '<div class="heading"><div><p class="eyebrow">HOURLY TEMPERATURE</p><h2>12 月 18 日天气实况</h2></div><p>阜阳 · 截至 08:00（其后时段为预报）</p></div><p>整点气温最低 -0.3°C，最高 1.7°C；8 时气温 0.9°C。实测时段（00—08 时）内多云转阴，0 个整点记录到降水，累计 0.0 mm。</p><div style="overflow-x:auto"><svg viewBox="0 0 800 260" role="img" aria-label="12月18日0时至23时整点气温变化曲线" style="width:100%;min-width:550px;height:auto"></svg></div><p class="note">根据<a href="https://open-meteo.com/">Open-Meteo 历史天气数据</a>（阜阳经纬度）绘制，整点气温为模式观测值，非全天极值。</p>';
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
  const pts = [[45.0, 301.8], [77.5, 315.0], [110.0, 312.8], [142.5, 311.7], [175.0, 305.1], [207.5, 302.9], [240.0, 304.0], [272.5, 304.0], [305.0, 305.1], [337.5, 304.0], [370.0, 301.8], [402.5, 299.6], [435.0, 298.5], [467.5, 296.3], [500.0, 301.8], [532.5, 304.0], [565.0, 306.2], [597.5, 309.5], [630.0, 316.1], [662.5, 318.3], [695.0, 318.3], [727.5, 318.3], [760.0, 318.3], [792.5, 318.3]];
  add('polyline', { points: pts.map(p => p.join(',')).join(' '), fill: 'none', stroke: '#e4874d', 'stroke-width': 3 });
  pts.forEach(([x, y], i) => {
    add('circle', { cx: x, cy: y, r: 3, fill: '#e4874d' });
    if (i % 3 === 0 || i === 23) {
      add('text', { x, y: 232, 'text-anchor': 'middle', fill: '#64776a', 'font-size': 12 }, String(i).padStart(2, '0') + ':00');
    }
  });
})();
