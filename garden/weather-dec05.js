(() => {
  const temperatures = [16.4, 16.8, 17.1, 16.3, 15.8, 16.0, 15.7, 15.0, 15.5, 15.5, 15.3, 15.3, 15.6, 16.6, 16.3, 15.6, 14.6, 13.7, 13.3, 12.9, 12.8, 12.6, 12.5, 12.4];
  const section = document.createElement('section');
  section.innerHTML = '<div class="heading"><div><p class="eyebrow">HOURLY TEMPERATURE</p><h2>12 月 5 日天气实况</h2></div><p>阜阳 · 截至 23:00</p></div><p>整点气温最低 12.4°C，最高 17.1°C；23 时气温 12.4°C。全天阴雨，15 个整点记录到降水，累计 27.6 mm。</p><div style="overflow-x:auto"><svg viewBox="0 0 800 260" role="img" aria-label="12月5日0时至23时整点气温变化曲线" style="width:100%;min-width:550px;height:auto"></svg></div><p class="note">根据<a href="https://open-meteo.com/">Open-Meteo 历史天气数据</a>（阜阳经纬度）绘制，整点气温为模式观测值，非全天极值。</p>';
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
  const pts = [[45.0, 134.6], [77.5, 130.2], [110.0, 126.9], [142.5, 135.7], [175.0, 141.2], [207.5, 139.0], [240.0, 142.3], [272.5, 150.0], [305.0, 144.5], [337.5, 144.5], [370.0, 146.7], [402.5, 146.7], [435.0, 143.4], [467.5, 132.4], [500.0, 135.7], [532.5, 143.4], [565.0, 154.4], [597.5, 164.3], [630.0, 168.7], [662.5, 173.1], [695.0, 174.2], [727.5, 176.4], [760.0, 177.5], [792.5, 178.6]];
  add('polyline', { points: pts.map(p => p.join(',')).join(' '), fill: 'none', stroke: '#e4874d', 'stroke-width': 3 });
  pts.forEach(([x, y], i) => {
    add('circle', { cx: x, cy: y, r: 3, fill: '#e4874d' });
    if (i % 3 === 0 || i === 23) {
      add('text', { x, y: 232, 'text-anchor': 'middle', fill: '#64776a', 'font-size': 12 }, String(i).padStart(2, '0') + ':00');
    }
  });
})();
