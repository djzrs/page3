(() => {
  const temperatures = [-0.4, -0.6, -0.8, -1.5, -1.9, -2.3, -2.6, -2.7, -1.5, 1.1, 3.6, 5.3, 6.6, 7.5, 8.2, 8.3, 7.9, 6.5, 5.6, 4.3, 3.5, 3.1, 3.0, 2.7];
  const section = document.createElement('section');
  section.innerHTML = '<div class="heading"><div><p class="eyebrow">HOURLY TEMPERATURE</p><h2>12 月 10 日天气实况</h2></div><p>阜阳 · 截至 18:00（其后时段为预报）</p></div><p>整点气温最低 -2.7°C，最高 8.3°C；18 时气温 5.6°C。实测时段（00—18 时）内晴转大致晴朗，0 个整点记录到降水，累计 0.0 mm。</p><div style="overflow-x:auto"><svg viewBox="0 0 800 260" role="img" aria-label="12月10日0时至23时整点气温变化曲线" style="width:100%;min-width:550px;height:auto"></svg></div><p class="note">根据<a href="https://open-meteo.com/">Open-Meteo 历史天气数据</a>（阜阳经纬度）绘制，整点气温为模式观测值，非全天极值。</p>';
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
  const pts = [[45.0, 319.4], [77.5, 321.6], [110.0, 323.8], [142.5, 331.5], [175.0, 335.9], [207.5, 340.3], [240.0, 343.6], [272.5, 344.7], [305.0, 331.5], [337.5, 302.9], [370.0, 275.4], [402.5, 256.7], [435.0, 242.4], [467.5, 232.5], [500.0, 224.8], [532.5, 223.7], [565.0, 228.1], [597.5, 243.5], [630.0, 253.4], [662.5, 267.7], [695.0, 276.5], [727.5, 280.9], [760.0, 282.0], [792.5, 285.3]];
  add('polyline', { points: pts.map(p => p.join(',')).join(' '), fill: 'none', stroke: '#e4874d', 'stroke-width': 3 });
  pts.forEach(([x, y], i) => {
    add('circle', { cx: x, cy: y, r: 3, fill: '#e4874d' });
    if (i % 3 === 0 || i === 23) {
      add('text', { x, y: 232, 'text-anchor': 'middle', fill: '#64776a', 'font-size': 12 }, String(i).padStart(2, '0') + ':00');
    }
  });
})();
