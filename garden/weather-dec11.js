(() => {
  const temperatures = [2.5, 2.7, 3.3, 3.0, 2.6, 2.5, 1.4, 1.0, 2.3, 3.6, 5.4, 7.0, 8.0, 8.9, 9.2, 9.0, 8.4, 7.4, 7.0, 6.9, 6.2, 6.3, 6.0, 5.4];
  const section = document.createElement('section');
  section.innerHTML = '<div class="heading"><div><p class="eyebrow">HOURLY TEMPERATURE</p><h2>12 月 11 日天气实况</h2></div><p>阜阳 · 截至 20:00（其后时段为预报）</p></div><p>整点气温最低 1.0°C，最高 9.2°C；20 时气温 6.2°C。实测时段（00—20 时）内阴转晴、阴，0 个整点记录到降水，累计 0.0 mm。</p><div style="overflow-x:auto"><svg viewBox="0 0 800 260" role="img" aria-label="12月11日0时至23时整点气温变化曲线" style="width:100%;min-width:550px;height:auto"></svg></div><p class="note">根据<a href="https://open-meteo.com/">Open-Meteo 历史天气数据</a>（阜阳经纬度）绘制，整点气温为模式观测值，非全天极值。</p>';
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
  const pts = [[45.0, 287.5], [77.5, 285.3], [110.0, 278.7], [142.5, 282.0], [175.0, 286.4], [207.5, 287.5], [240.0, 299.6], [272.5, 304.0], [305.0, 289.7], [337.5, 275.4], [370.0, 255.6], [402.5, 238.0], [435.0, 227.0], [467.5, 217.1], [500.0, 213.8], [532.5, 216.0], [565.0, 222.6], [597.5, 233.6], [630.0, 238.0], [662.5, 239.1], [695.0, 246.8], [727.5, 245.7], [760.0, 249.0], [792.5, 255.6]];
  add('polyline', { points: pts.map(p => p.join(',')).join(' '), fill: 'none', stroke: '#e4874d', 'stroke-width': 3 });
  pts.forEach(([x, y], i) => {
    add('circle', { cx: x, cy: y, r: 3, fill: '#e4874d' });
    if (i % 3 === 0 || i === 23) {
      add('text', { x, y: 232, 'text-anchor': 'middle', fill: '#64776a', 'font-size': 12 }, String(i).padStart(2, '0') + ':00');
    }
  });
})();
