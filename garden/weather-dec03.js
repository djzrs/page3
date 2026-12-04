(() => {
  const temperatures = [10.7,10.4,10.7,10.0,9.7,9.8,9.8,10.0,10.4,11.2,12.1,12.5,13.6,14.4,14.3,14.2,14.1,13.4,13.1,13.3,12.8,12.7,12.6,12.5];
  const section = document.createElement('section');
  section.innerHTML = '<div class="heading"><div><p class="eyebrow">HOURLY TEMPERATURE</p><h2>12 月 3 日天气实况</h2></div><p>阜阳 · 截至 23:00</p></div><p>整点气温最低 9.7°C，最高 14.4°C；23 时气温 12.5°C。全天有雾气，能见度偏低，全天无降水。</p><div style="overflow-x:auto"><svg viewBox="0 0 800 260" role="img" aria-label="12月3日0时至23时整点气温变化曲线" style="width:100%;min-width:550px;height:auto"></svg></div><p class="note">根据<a href="https://open-meteo.com/">Open-Meteo 历史天气数据</a>（阜阳经纬度）绘制，整点气温为模式观测值，非全天极值。</p>';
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
  const pts = [[45.0,142.3],[77.5,145.6],[110.0,142.3],[142.5,150.0],[175.0,153.3],[207.5,152.2],[240.0,152.2],[272.5,150.0],[305.0,145.6],[337.5,136.8],[370.0,126.9],[402.5,122.5],[435.0,110.4],[467.5,101.6],[500.0,102.7],[532.5,103.8],[565.0,104.9],[597.5,112.6],[630.0,115.9],[662.5,113.7],[695.0,119.2],[727.5,120.3],[760.0,121.4],[792.5,122.5]];
  add('polyline', { points: pts.map(p => p.join(',')).join(' '), fill: 'none', stroke: '#e4874d', 'stroke-width': 3 });
  pts.forEach(([x, y], i) => {
    add('circle', { cx: x, cy: y, r: 3, fill: '#e4874d' });
    if (i % 3 === 0 || i === 23) {
      add('text', { x, y: 232, 'text-anchor': 'middle', fill: '#64776a', 'font-size': 12 }, String(i).padStart(2, '0') + ':00');
    }
  });
})();
