(() => {
  const temperatures = [4.7,4.4,4.3,3.9,3.8,3.8,3.9,4.0,5.4,7.8,10.4,12.8,15.0,16.5,17.7,18.0,17.2,15.0,13.7,13.5,13.3,12.9,12.6,12.3];
  const section = document.createElement('section');
  section.innerHTML = '<div class="heading"><div><p class="eyebrow">HOURLY TEMPERATURE</p><h2>11 月 29 日天气实况</h2></div><p>阜阳 · 截至 23:00</p></div><p>整点气温最低 3.8°C，最高 18.0°C；23 时气温 12.3°C。全天晴朗，阳光充足，全天无降水。</p><div style="overflow-x:auto"><svg viewBox="0 0 800 260" role="img" aria-label="11月29日0时至23时整点气温变化曲线" style="width:100%;min-width:550px;height:auto"></svg></div><p class="note">根据<a href="https://open-meteo.com/">Open-Meteo 历史天气数据</a>（阜阳经纬度）绘制，整点气温为模式观测值，非全天极值。</p>';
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
  const pts = [[45.0,166.2],[77.5,168.7],[110.0,169.5],[142.5,172.8],[175.0,173.7],[207.5,173.7],[240.0,172.8],[272.5,172.0],[305.0,160.4],[337.5,140.7],[370.0,119.2],[402.5,99.4],[435.0,81.2],[467.5,68.9],[500.0,59.0],[532.5,56.5],[565.0,63.1],[597.5,81.2],[630.0,92.0],[662.5,93.6],[695.0,95.3],[727.5,98.6],[760.0,101.0],[792.5,103.5]];
  add('polyline', { points: pts.map(p => p.join(',')).join(' '), fill: 'none', stroke: '#e4874d', 'stroke-width': 3 });
  pts.forEach(([x, y], i) => {
    add('circle', { cx: x, cy: y, r: 3, fill: '#e4874d' });
    if (i % 3 === 0 || i === 23) {
      add('text', { x, y: 232, 'text-anchor': 'middle', fill: '#64776a', 'font-size': 12 }, String(i).padStart(2, '0') + ':00');
    }
  });
})();
