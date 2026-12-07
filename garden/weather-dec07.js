(() => {
  const temperatures = [9.2, 8.9, 6.8, 5.9, 5.6, 5.4, 5.3, 5.0, 4.5, 4.4, 4.3, 4.6, 5.4, 5.2, 4.1, 4.1, 4.1, 3.8, 3.6, 3.6, 3.4, 3.1, 2.8, 2.7];
  const section = document.createElement('section');
  section.innerHTML = '<div class="heading"><div><p class="eyebrow">HOURLY TEMPERATURE</p><h2>12 月 7 日天气实况</h2></div><p>阜阳 · 截至 23:00</p></div><p>整点气温最低 2.7°C，最高 9.2°C；23 时气温 2.7°C。全天中雨，23 个整点记录到降水，累计 17.5 mm。</p><div style="overflow-x:auto"><svg viewBox="0 0 800 260" role="img" aria-label="12月6日0时至23时整点气温变化曲线" style="width:100%;min-width:550px;height:auto"></svg></div><p class="note">根据<a href="https://open-meteo.com/">Open-Meteo 历史天气数据</a>（阜阳经纬度）绘制，整点气温为模式观测值，非全天极值。</p>';
  const anchor = document.querySelector('#archive');
  if (anchor) anchor.before(section);
  const svg = section.querySelector('svg'), ns = 'http://www.w3.org/2000/svg';
  function add(name, attrs, text) {
    const node = document.createElementNS(ns, name);
    for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
    if (text !== undefined) node.textContent = text;
    svg.appendChild(node);
  }
    add('line', { x1: 40, y1: 205.0, x2: 770, y2: 205.0, stroke: '#dce5dd' });
    add('text', { x: 8, y: 209.0, fill: '#64776a', 'font-size': 12 }, '10°');
    add('line', { x1: 40, y1: 150.0, x2: 770, y2: 150.0, stroke: '#dce5dd' });
    add('text', { x: 8, y: 154.0, fill: '#64776a', 'font-size': 12 }, '15°');
    add('line', { x1: 40, y1: 95.0, x2: 770, y2: 95.0, stroke: '#dce5dd' });
    add('text', { x: 8, y: 99.0, fill: '#64776a', 'font-size': 12 }, '20°');
    add('line', { x1: 40, y1: 40.0, x2: 770, y2: 40.0, stroke: '#dce5dd' });
    add('text', { x: 8, y: 44.0, fill: '#64776a', 'font-size': 12 }, '25°');
  const pts = [[45.0, 213.8], [77.5, 217.1], [110.0, 240.2], [142.5, 250.1], [175.0, 253.4], [207.5, 255.6], [240.0, 256.7], [272.5, 260.0], [305.0, 265.5], [337.5, 266.6], [370.0, 267.7], [402.5, 264.4], [435.0, 255.6], [467.5, 257.8], [500.0, 269.9], [532.5, 269.9], [565.0, 269.9], [597.5, 273.2], [630.0, 275.4], [662.5, 275.4], [695.0, 277.6], [727.5, 280.9], [760.0, 284.2], [792.5, 285.3]];
  add('polyline', { points: pts.map(p => p.join(',')).join(' '), fill: 'none', stroke: '#e4874d', 'stroke-width': 3 });
  pts.forEach(([x, y], i) => {
    add('circle', { cx: x, cy: y, r: 3, fill: '#e4874d' });
    if (i % 3 === 0 || i === 23) {
      add('text', { x, y: 232, 'text-anchor': 'middle', fill: '#64776a', 'font-size': 12 }, String(i).padStart(2, '0') + ':00');
    }
  });
})();
