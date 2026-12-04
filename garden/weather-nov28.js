(() => {
  const temperatures = [8.6,8.6,9.4,8.6,7.0,6.7,6.2,5.9,7.8,9.5,11.6,13.4,14.6,14.8,15.3,14.8,13.8,10.9,9.3,8.2,7.6,6.4,5.7,5.1];
  const section = document.createElement('section');
  section.innerHTML = '<div class="heading"><div><p class="eyebrow">HOURLY TEMPERATURE</p><h2>11 月 28 日天气实况</h2></div><p>阜阳 · 截至 23:00</p></div><p>整点气温最低 5.1°C，最高 15.3°C；23 时气温 5.1°C。断续出现毛毛雨，全天累计降水 0.1 mm。</p><div style="overflow-x:auto"><svg viewBox="0 0 800 260" role="img" aria-label="11月28日0时至23时整点气温变化曲线" style="width:100%;min-width:550px;height:auto"></svg></div><p class="note">根据<a href="https://open-meteo.com/">Open-Meteo 历史天气数据</a>（阜阳经纬度）绘制，整点气温为模式观测值，非全天极值。</p>';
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
    add('text', { x: 8, y: 209.0, fill: '#64776a', 'font-size': 12 }, '0°');
    add('line', { x1: 40, y1: 163.8, x2: 770, y2: 163.8, stroke: '#dce5dd' });
    add('text', { x: 8, y: 167.8, fill: '#64776a', 'font-size': 12 }, '5°');
    add('line', { x1: 40, y1: 122.5, x2: 770, y2: 122.5, stroke: '#dce5dd' });
    add('text', { x: 8, y: 126.5, fill: '#64776a', 'font-size': 12 }, '10°');
    add('line', { x1: 40, y1: 81.2, x2: 770, y2: 81.2, stroke: '#dce5dd' });
    add('text', { x: 8, y: 85.2, fill: '#64776a', 'font-size': 12 }, '15°');
    add('line', { x1: 40, y1: 40.0, x2: 770, y2: 40.0, stroke: '#dce5dd' });
    add('text', { x: 8, y: 44.0, fill: '#64776a', 'font-size': 12 }, '20°');
  const pts = [[45.0,134.1],[77.5,134.1],[110.0,127.5],[142.5,134.1],[175.0,147.2],[207.5,149.7],[240.0,153.8],[272.5,156.3],[305.0,140.7],[337.5,126.6],[370.0,109.3],[402.5,94.5],[435.0,84.5],[467.5,82.9],[500.0,78.8],[532.5,82.9],[565.0,91.1],[597.5,115.1],[630.0,128.3],[662.5,137.4],[695.0,142.3],[727.5,152.2],[760.0,158.0],[792.5,162.9]];
  add('polyline', { points: pts.map(p => p.join(',')).join(' '), fill: 'none', stroke: '#e4874d', 'stroke-width': 3 });
  pts.forEach(([x, y], i) => {
    add('circle', { cx: x, cy: y, r: 3, fill: '#e4874d' });
    if (i % 3 === 0 || i === 23) {
      add('text', { x, y: 232, 'text-anchor': 'middle', fill: '#64776a', 'font-size': 12 }, String(i).padStart(2, '0') + ':00');
    }
  });
})();
