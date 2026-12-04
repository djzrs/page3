(() => {
  const temperatures = [11.3,10.9,10.9,10.3,9.8,9.8,9.2,8.8,10.2,12.1,14.5,16.8,18.7,19.9,20.6,20.4,19.5,17.3,15.6,14.7,14.5,13.7,13.2,12.7];
  const section = document.createElement('section');
  section.innerHTML = '<div class="heading"><div><p class="eyebrow">HOURLY TEMPERATURE</p><h2>12 月 1 日天气实况</h2></div><p>阜阳 · 截至 23:00</p></div><p>整点气温最低 8.8°C，最高 20.6°C；23 时气温 12.7°C。全天晴朗，阳光充足，全天无降水。</p><div style="overflow-x:auto"><svg viewBox="0 0 800 260" role="img" aria-label="12月1日0时至23时整点气温变化曲线" style="width:100%;min-width:550px;height:auto"></svg></div><p class="note">根据<a href="https://open-meteo.com/">Open-Meteo 历史天气数据</a>（阜阳经纬度）绘制，整点气温为模式观测值，非全天极值。</p>';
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
  const pts = [[45.0,153.0],[77.5,156.3],[110.0,156.3],[142.5,161.3],[175.0,165.4],[207.5,165.4],[240.0,170.4],[272.5,173.7],[305.0,162.1],[337.5,146.4],[370.0,126.6],[402.5,107.6],[435.0,92.0],[467.5,82.1],[500.0,76.3],[532.5,78.0],[565.0,85.4],[597.5,103.5],[630.0,117.5],[662.5,125.0],[695.0,126.6],[727.5,133.2],[760.0,137.4],[792.5,141.5]];
  add('polyline', { points: pts.map(p => p.join(',')).join(' '), fill: 'none', stroke: '#e4874d', 'stroke-width': 3 });
  pts.forEach(([x, y], i) => {
    add('circle', { cx: x, cy: y, r: 3, fill: '#e4874d' });
    if (i % 3 === 0 || i === 23) {
      add('text', { x, y: 232, 'text-anchor': 'middle', fill: '#64776a', 'font-size': 12 }, String(i).padStart(2, '0') + ':00');
    }
  });
})();
