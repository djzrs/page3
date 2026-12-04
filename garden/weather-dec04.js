(() => {
  const temperatures = [12.5,12.6,12.7,12.9,13.0,13.0,12.4,12.6,12.8,13.5,14.4,15.5,17.6,19.2,18.9,18.1,17.9,17.7,16.7,17.1,17.1,17.4,17.1,16.9];
  const section = document.createElement('section');
  section.innerHTML = '<div class="heading"><div><p class="eyebrow">HOURLY TEMPERATURE</p><h2>12 月 4 日天气实况</h2></div><p>阜阳 · 截至 23:00</p></div><p>整点气温最低 12.4°C，最高 19.2°C；23 时气温 16.9°C。出现雷雨，全天累计降水 4.2 mm。</p><div style="overflow-x:auto"><svg viewBox="0 0 800 260" role="img" aria-label="12月4日0时至23时整点气温变化曲线" style="width:100%;min-width:550px;height:auto"></svg></div><p class="note">根据<a href="https://open-meteo.com/">Open-Meteo 历史天气数据</a>（阜阳经纬度）绘制，整点气温为模式观测值，非全天极值。</p>';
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
  const pts = [[45.0,177.5],[77.5,176.4],[110.0,175.3],[142.5,173.1],[175.0,172.0],[207.5,172.0],[240.0,178.6],[272.5,176.4],[305.0,174.2],[337.5,166.5],[370.0,156.6],[402.5,144.5],[435.0,121.4],[467.5,103.8],[500.0,107.1],[532.5,115.9],[565.0,118.1],[597.5,120.3],[630.0,131.3],[662.5,126.9],[695.0,126.9],[727.5,123.6],[760.0,126.9],[792.5,129.1]];
  add('polyline', { points: pts.map(p => p.join(',')).join(' '), fill: 'none', stroke: '#e4874d', 'stroke-width': 3 });
  pts.forEach(([x, y], i) => {
    add('circle', { cx: x, cy: y, r: 3, fill: '#e4874d' });
    if (i % 3 === 0 || i === 23) {
      add('text', { x, y: 232, 'text-anchor': 'middle', fill: '#64776a', 'font-size': 12 }, String(i).padStart(2, '0') + ':00');
    }
  });
})();
