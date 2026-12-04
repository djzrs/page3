(() => {
  const temperatures = [11.2,11.3,10.7,11.2,10.9,10.6,9.0,8.0,9.3,11.5,12.8,15.1,15.9,16.0,16.4,16.4,15.4,13.2,11.8,11.0,10.6,9.5,8.7,7.9];
  const section = document.createElement('section');
  section.innerHTML = '<div class="heading"><div><p class="eyebrow">HOURLY TEMPERATURE</p><h2>11 月 23 日天气实况</h2></div><p>阜阳 · 截至 23:00</p></div><p>整点气温最低 7.9°C，最高 16.4°C；23 时气温 7.9°C。全天云层较厚，天色偏阴，全天无降水。</p><div style="overflow-x:auto"><svg viewBox="0 0 800 260" role="img" aria-label="11月23日0时至23时整点气温变化曲线" style="width:100%;min-width:550px;height:auto"></svg></div><p class="note">根据<a href="https://open-meteo.com/">Open-Meteo 历史天气数据</a>（阜阳经纬度）绘制，整点气温为模式观测值，非全天极值。</p>';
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
  const pts = [[45.0,136.8],[77.5,135.7],[110.0,142.3],[142.5,136.8],[175.0,140.1],[207.5,143.4],[240.0,161.0],[272.5,172.0],[305.0,157.7],[337.5,133.5],[370.0,119.2],[402.5,93.9],[435.0,85.1],[467.5,84.0],[500.0,79.6],[532.5,79.6],[565.0,90.6],[597.5,114.8],[630.0,130.2],[662.5,139.0],[695.0,143.4],[727.5,155.5],[760.0,164.3],[792.5,173.1]];
  add('polyline', { points: pts.map(p => p.join(',')).join(' '), fill: 'none', stroke: '#e4874d', 'stroke-width': 3 });
  pts.forEach(([x, y], i) => {
    add('circle', { cx: x, cy: y, r: 3, fill: '#e4874d' });
    if (i % 3 === 0 || i === 23) {
      add('text', { x, y: 232, 'text-anchor': 'middle', fill: '#64776a', 'font-size': 12 }, String(i).padStart(2, '0') + ':00');
    }
  });
})();
