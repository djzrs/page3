(() => {
  const temperatures = [10.6, 10.4, 10.2, 9.9, 10.0, 10.0, 10.2, 10.5, 10.2, 11.1, 11.4, 11.6, 11.8, 12.3, 12.4, 12.1, 11.3, 10.8, 10.6, 10.4, 9.9, 9.7, 9.5, 9.4];
  const section = document.createElement('section');
  section.innerHTML = '<div class="heading"><div><p class="eyebrow">HOURLY TEMPERATURE</p><h2>12 月 6 日天气实况</h2></div><p>阜阳 · 截至 23:00</p></div><p>整点气温最低 9.4°C，最高 12.4°C；23 时气温 9.4°C。全天中雨，16 个整点记录到降水，累计 11.9 mm。</p><div style="overflow-x:auto"><svg viewBox="0 0 800 260" role="img" aria-label="12月6日0时至23时整点气温变化曲线" style="width:100%;min-width:550px;height:auto"></svg></div><p class="note">根据<a href="https://open-meteo.com/">Open-Meteo 历史天气数据</a>（阜阳经纬度）绘制，整点气温为模式观测值，非全天极值。</p>';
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
  const pts = [[45.0, 198.4], [77.5, 200.6], [110.0, 202.8], [142.5, 206.1], [175.0, 205.0], [207.5, 205.0], [240.0, 202.8], [272.5, 199.5], [305.0, 202.8], [337.5, 192.9], [370.0, 189.6], [402.5, 187.4], [435.0, 185.2], [467.5, 179.7], [500.0, 178.6], [532.5, 181.9], [565.0, 190.7], [597.5, 196.2], [630.0, 198.4], [662.5, 200.6], [695.0, 206.1], [727.5, 208.3], [760.0, 210.5], [792.5, 211.6]];
  add('polyline', { points: pts.map(p => p.join(',')).join(' '), fill: 'none', stroke: '#e4874d', 'stroke-width': 3 });
  pts.forEach(([x, y], i) => {
    add('circle', { cx: x, cy: y, r: 3, fill: '#e4874d' });
    if (i % 3 === 0 || i === 23) {
      add('text', { x, y: 232, 'text-anchor': 'middle', fill: '#64776a', 'font-size': 12 }, String(i).padStart(2, '0') + ':00');
    }
  });
})();
