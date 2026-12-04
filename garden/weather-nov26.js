(() => {
  const temperatures = [11.5,11.1,10.9,10.5,10.1,9.8,9.6,9.5,10.4,12.1,13.8,15.4,17.0,17.9,18.8,18.8,18.0,16.3,14.8,14.1,13.6,13.0,12.4,11.9];
  const section = document.createElement('section');
  section.innerHTML = '<div class="heading"><div><p class="eyebrow">HOURLY TEMPERATURE</p><h2>11 月 26 日天气实况</h2></div><p>阜阳 · 截至 23:00</p></div><p>整点气温最低 9.5°C，最高 18.8°C；23 时气温 11.9°C。全天云层较厚，天色偏阴，全天无降水。</p><div style="overflow-x:auto"><svg viewBox="0 0 800 260" role="img" aria-label="11月26日0时至23时整点气温变化曲线" style="width:100%;min-width:550px;height:auto"></svg></div><p class="note">根据<a href="https://open-meteo.com/">Open-Meteo 历史天气数据</a>（阜阳经纬度）绘制，整点气温为模式观测值，非全天极值。</p>';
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
  const pts = [[45.0,133.5],[77.5,137.9],[110.0,140.1],[142.5,144.5],[175.0,148.9],[207.5,152.2],[240.0,154.4],[272.5,155.5],[305.0,145.6],[337.5,126.9],[370.0,108.2],[402.5,90.6],[435.0,73.0],[467.5,63.1],[500.0,53.2],[532.5,53.2],[565.0,62.0],[597.5,80.7],[630.0,97.2],[662.5,104.9],[695.0,110.4],[727.5,117.0],[760.0,123.6],[792.5,129.1]];
  add('polyline', { points: pts.map(p => p.join(',')).join(' '), fill: 'none', stroke: '#e4874d', 'stroke-width': 3 });
  pts.forEach(([x, y], i) => {
    add('circle', { cx: x, cy: y, r: 3, fill: '#e4874d' });
    if (i % 3 === 0 || i === 23) {
      add('text', { x, y: 232, 'text-anchor': 'middle', fill: '#64776a', 'font-size': 12 }, String(i).padStart(2, '0') + ':00');
    }
  });
})();
