(() => {
  const temperatures = [3.3, 3.2, 3.4, 2.7, 2.6, 2.1, 2.5, 3.2, 3.6, 4.1, 4.9, 5.7, 6.9, 6.9, 7.2, 7.4, 7.6, 7.2, 6.6, 6.2, 5.9, 5.7, 5.5, 5.5];
  const section = document.createElement('section');
  section.innerHTML = '<div class="heading"><div><p class="eyebrow">HOURLY TEMPERATURE</p><h2>12 月 30 日天气实况</h2></div><p>阜阳 · 截至 08:00（其后时段为预报）</p></div><p>整点气温最低 2.1°C，最高 7.6°C；8 时气温 3.6°C。实测时段（00—08 时）内阴转多云、阴，0 个整点记录到降水，累计 0.0 mm。</p><div style="overflow-x:auto"><svg viewBox="0 0 800 260" role="img" aria-label="12月30日0时至23时整点气温变化曲线" style="width:100%;min-width:550px;height:auto"></svg></div><p class="note">根据<a href="https://open-meteo.com/">Open-Meteo 历史天气数据</a>（阜阳经纬度）绘制，整点气温为模式观测值，非全天极值。</p>';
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
  const pts = [[45.0, 278.7], [77.5, 279.8], [110.0, 277.6], [142.5, 285.3], [175.0, 286.4], [207.5, 291.9], [240.0, 287.5], [272.5, 279.8], [305.0, 275.4], [337.5, 269.9], [370.0, 261.1], [402.5, 252.3], [435.0, 239.1], [467.5, 239.1], [500.0, 235.8], [532.5, 233.6], [565.0, 231.4], [597.5, 235.8], [630.0, 242.4], [662.5, 246.8], [695.0, 250.1], [727.5, 252.3], [760.0, 254.5], [792.5, 254.5]];
  add('polyline', { points: pts.map(p => p.join(',')).join(' '), fill: 'none', stroke: '#e4874d', 'stroke-width': 3 });
  pts.forEach(([x, y], i) => {
    add('circle', { cx: x, cy: y, r: 3, fill: '#e4874d' });
    if (i % 3 === 0 || i === 23) {
      add('text', { x, y: 232, 'text-anchor': 'middle', fill: '#64776a', 'font-size': 12 }, String(i).padStart(2, '0') + ':00');
    }
  });
})();
