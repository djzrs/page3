(() => {
  const temperatures = [11.6,11.2,11.1,10.6,10.3,10.0,9.4,9.0,11.5,13.4,14.7,15.4,15.7,15.2,16.1,17.0,16.0,13.6,13.1,10.9,9.9,8.7,8.5,8.2];
  const section = document.createElement('section');
  section.innerHTML = '<div class="heading"><div><p class="eyebrow">HOURLY TEMPERATURE</p><h2>11 月 27 日天气实况</h2></div><p>阜阳 · 截至 23:00</p></div><p>整点气温最低 8.2°C，最高 17.0°C；23 时气温 8.2°C。断续出现毛毛雨，全天累计降水 0.1 mm。</p><div style="overflow-x:auto"><svg viewBox="0 0 800 260" role="img" aria-label="11月27日0时至23时整点气温变化曲线" style="width:100%;min-width:550px;height:auto"></svg></div><p class="note">根据<a href="https://open-meteo.com/">Open-Meteo 历史天气数据</a>（阜阳经纬度）绘制，整点气温为模式观测值，非全天极值。</p>';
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
    add('text', { x: 8, y: 209.0, fill: '#64776a', 'font-size': 12 }, '5°');
    add('line', { x1: 40, y1: 150.0, x2: 770, y2: 150.0, stroke: '#dce5dd' });
    add('text', { x: 8, y: 154.0, fill: '#64776a', 'font-size': 12 }, '10°');
    add('line', { x1: 40, y1: 95.0, x2: 770, y2: 95.0, stroke: '#dce5dd' });
    add('text', { x: 8, y: 99.0, fill: '#64776a', 'font-size': 12 }, '15°');
    add('line', { x1: 40, y1: 40.0, x2: 770, y2: 40.0, stroke: '#dce5dd' });
    add('text', { x: 8, y: 44.0, fill: '#64776a', 'font-size': 12 }, '20°');
  const pts = [[45.0,132.4],[77.5,136.8],[110.0,137.9],[142.5,143.4],[175.0,146.7],[207.5,150.0],[240.0,156.6],[272.5,161.0],[305.0,133.5],[337.5,112.6],[370.0,98.3],[402.5,90.6],[435.0,87.3],[467.5,92.8],[500.0,82.9],[532.5,73.0],[565.0,84.0],[597.5,110.4],[630.0,115.9],[662.5,140.1],[695.0,151.1],[727.5,164.3],[760.0,166.5],[792.5,169.8]];
  add('polyline', { points: pts.map(p => p.join(',')).join(' '), fill: 'none', stroke: '#e4874d', 'stroke-width': 3 });
  pts.forEach(([x, y], i) => {
    add('circle', { cx: x, cy: y, r: 3, fill: '#e4874d' });
    if (i % 3 === 0 || i === 23) {
      add('text', { x, y: 232, 'text-anchor': 'middle', fill: '#64776a', 'font-size': 12 }, String(i).padStart(2, '0') + ':00');
    }
  });
})();
