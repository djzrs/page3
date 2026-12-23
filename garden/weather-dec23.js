(() => {
  const temperatures = [3.6, 3.6, 3.6, 2.5, 3.1, 3.0, 2.9, 3.0, 3.5, 5.0, 6.7, 7.7, 8.6, 9.6, 10.1, 10.0, 9.6, 7.4, 5.7, 5.0, 4.5, 4.0, 2.9, 2.3];
  const section = document.createElement('section');
  section.innerHTML = '<div class="heading"><div><p class="eyebrow">HOURLY TEMPERATURE</p><h2>12 月 23 日天气实况</h2></div><p>阜阳 · 截至 20:00（其后时段为预报）</p></div><p>整点气温最低 2.3°C，最高 10.1°C；20 时气温 4.5°C。实测时段（00—20 时）内阴转多云、晴，0 个整点记录到降水，累计 0.0 mm。</p><div style="overflow-x:auto"><svg viewBox="0 0 800 260" role="img" aria-label="12月23日0时至23时整点气温变化曲线" style="width:100%;min-width:550px;height:auto"></svg></div><p class="note">根据<a href="https://open-meteo.com/">Open-Meteo 历史天气数据</a>（阜阳经纬度）绘制，整点气温为模式观测值，非全天极值。</p>';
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
  const pts = [[45.0, 275.4], [77.5, 275.4], [110.0, 275.4], [142.5, 287.5], [175.0, 280.9], [207.5, 282.0], [240.0, 283.1], [272.5, 282.0], [305.0, 276.5], [337.5, 260.0], [370.0, 241.3], [402.5, 230.3], [435.0, 220.4], [467.5, 209.4], [500.0, 203.9], [532.5, 205.0], [565.0, 209.4], [597.5, 233.6], [630.0, 252.3], [662.5, 260.0], [695.0, 265.5], [727.5, 271.0], [760.0, 283.1], [792.5, 289.7]];
  add('polyline', { points: pts.map(p => p.join(',')).join(' '), fill: 'none', stroke: '#e4874d', 'stroke-width': 3 });
  pts.forEach(([x, y], i) => {
    add('circle', { cx: x, cy: y, r: 3, fill: '#e4874d' });
    if (i % 3 === 0 || i === 23) {
      add('text', { x, y: 232, 'text-anchor': 'middle', fill: '#64776a', 'font-size': 12 }, String(i).padStart(2, '0') + ':00');
    }
  });
})();
