(() => {
  const temperatures = [4.8,4.5,4.4,3.7,3.4,3.2,3.3,3.3,5.2,7.7,10.3,12.7,14.4,15.5,16.1,15.7,15.3,13.9,13.0,12.8,12.3,12.0,11.8,11.7];
  const section = document.createElement('section');
  section.innerHTML = '<div class="heading"><div><p class="eyebrow">HOURLY TEMPERATURE</p><h2>11 月 25 日天气实况</h2></div><p>阜阳 · 截至 23:00</p></div><p>整点气温最低 3.2°C，最高 16.1°C；23 时气温 11.7°C。全天云层较厚，天色偏阴，全天无降水。</p><div style="overflow-x:auto"><svg viewBox="0 0 800 260" role="img" aria-label="11月25日0时至23时整点气温变化曲线" style="width:100%;min-width:550px;height:auto"></svg></div><p class="note">根据<a href="https://open-meteo.com/">Open-Meteo 历史天气数据</a>（阜阳经纬度）绘制，整点气温为模式观测值，非全天极值。</p>';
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
  const pts = [[45.0,165.4],[77.5,167.9],[110.0,168.7],[142.5,174.5],[175.0,176.9],[207.5,178.6],[240.0,177.8],[272.5,177.8],[305.0,162.1],[337.5,141.5],[370.0,120.0],[402.5,100.2],[435.0,86.2],[467.5,77.1],[500.0,72.2],[532.5,75.5],[565.0,78.8],[597.5,90.3],[630.0,97.8],[662.5,99.4],[695.0,103.5],[727.5,106.0],[760.0,107.6],[792.5,108.5]];
  add('polyline', { points: pts.map(p => p.join(',')).join(' '), fill: 'none', stroke: '#e4874d', 'stroke-width': 3 });
  pts.forEach(([x, y], i) => {
    add('circle', { cx: x, cy: y, r: 3, fill: '#e4874d' });
    if (i % 3 === 0 || i === 23) {
      add('text', { x, y: 232, 'text-anchor': 'middle', fill: '#64776a', 'font-size': 12 }, String(i).padStart(2, '0') + ':00');
    }
  });
})();
