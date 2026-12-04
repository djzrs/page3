(() => {
  const temperatures = [11.9,11.4,11.0,10.6,10.2,10.1,10.2,10.3,11.6,14.0,16.3,18.3,19.7,20.6,21.6,21.5,20.5,17.9,15.9,14.5,14.0,13.5,13.0,12.3];
  const section = document.createElement('section');
  section.innerHTML = '<div class="heading"><div><p class="eyebrow">HOURLY TEMPERATURE</p><h2>11 月 30 日天气实况</h2></div><p>阜阳 · 截至 23:00</p></div><p>整点气温最低 10.1°C，最高 21.6°C；23 时气温 12.3°C。全天晴朗，阳光充足，全天无降水。</p><div style="overflow-x:auto"><svg viewBox="0 0 800 260" role="img" aria-label="11月30日0时至23时整点气温变化曲线" style="width:100%;min-width:550px;height:auto"></svg></div><p class="note">根据<a href="https://open-meteo.com/">Open-Meteo 历史天气数据</a>（阜阳经纬度）绘制，整点气温为模式观测值，非全天极值。</p>';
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
    add('line', { x1: 40, y1: 163.8, x2: 770, y2: 163.8, stroke: '#dce5dd' });
    add('text', { x: 8, y: 167.8, fill: '#64776a', 'font-size': 12 }, '10°');
    add('line', { x1: 40, y1: 122.5, x2: 770, y2: 122.5, stroke: '#dce5dd' });
    add('text', { x: 8, y: 126.5, fill: '#64776a', 'font-size': 12 }, '15°');
    add('line', { x1: 40, y1: 81.2, x2: 770, y2: 81.2, stroke: '#dce5dd' });
    add('text', { x: 8, y: 85.2, fill: '#64776a', 'font-size': 12 }, '20°');
    add('line', { x1: 40, y1: 40.0, x2: 770, y2: 40.0, stroke: '#dce5dd' });
    add('text', { x: 8, y: 44.0, fill: '#64776a', 'font-size': 12 }, '25°');
  const pts = [[45.0,148.1],[77.5,152.2],[110.0,155.5],[142.5,158.8],[175.0,162.1],[207.5,162.9],[240.0,162.1],[272.5,161.3],[305.0,150.6],[337.5,130.8],[370.0,111.8],[402.5,95.3],[435.0,83.7],[467.5,76.3],[500.0,68.0],[532.5,68.9],[565.0,77.1],[597.5,98.6],[630.0,115.1],[662.5,126.6],[695.0,130.8],[727.5,134.9],[760.0,139.0],[792.5,144.8]];
  add('polyline', { points: pts.map(p => p.join(',')).join(' '), fill: 'none', stroke: '#e4874d', 'stroke-width': 3 });
  pts.forEach(([x, y], i) => {
    add('circle', { cx: x, cy: y, r: 3, fill: '#e4874d' });
    if (i % 3 === 0 || i === 23) {
      add('text', { x, y: 232, 'text-anchor': 'middle', fill: '#64776a', 'font-size': 12 }, String(i).padStart(2, '0') + ':00');
    }
  });
})();
