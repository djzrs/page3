(() => {
  const temperatures = [1.0, 1.1, 1.2, 1.2, 1.1, 0.9, 0.5, -0.2, 1.2, 1.9, 2.9, 4.5, 5.4, 6.1, 5.7, 5.3, 4.8, 4.1, 2.7, 2.0, 3.0, 2.6, 1.6, 0.3];
  const section = document.createElement('section');
  section.innerHTML = '<div class="heading"><div><p class="eyebrow">HOURLY TEMPERATURE</p><h2>12 月 9 日天气实况</h2></div><p>阜阳 · 截至 23:00</p></div><p>整点气温最低 -0.2°C，最高 6.1°C；23 时气温 0.3°C。全天阴转多云，0 个整点记录到降水，累计 0.0 mm。</p><div style="overflow-x:auto"><svg viewBox="0 0 800 260" role="img" aria-label="12月9日0时至23时整点气温变化曲线" style="width:100%;min-width:550px;height:auto"></svg></div><p class="note">根据<a href="https://open-meteo.com/">Open-Meteo 历史天气数据</a>（阜阳经纬度）绘制，整点气温为模式观测值，非全天极值。</p>';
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
  const pts = [[45.0, 304.0], [77.5, 302.9], [110.0, 301.8], [142.5, 301.8], [175.0, 302.9], [207.5, 305.1], [240.0, 309.5], [272.5, 317.2], [305.0, 301.8], [337.5, 294.1], [370.0, 283.1], [402.5, 265.5], [435.0, 255.6], [467.5, 247.9], [500.0, 252.3], [532.5, 256.7], [565.0, 262.2], [597.5, 269.9], [630.0, 285.3], [662.5, 293.0], [695.0, 282.0], [727.5, 286.4], [760.0, 297.4], [792.5, 311.7]];
  add('polyline', { points: pts.map(p => p.join(',')).join(' '), fill: 'none', stroke: '#e4874d', 'stroke-width': 3 });
  pts.forEach(([x, y], i) => {
    add('circle', { cx: x, cy: y, r: 3, fill: '#e4874d' });
    if (i % 3 === 0 || i === 23) {
      add('text', { x, y: 232, 'text-anchor': 'middle', fill: '#64776a', 'font-size': 12 }, String(i).padStart(2, '0') + ':00');
    }
  });
})();
