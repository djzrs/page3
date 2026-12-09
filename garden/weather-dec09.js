(() => {
  const temperatures = [1.0, 1.1, 1.2, 1.2, 1.1, 0.9, 0.5, -0.2, -0.2, 1.1, 2.3, 3.5, 4.2, 4.7, 5.1, 5.1, 4.6, 3.3, 2.1, 1.4, 0.7, 0.0, -0.8, -1.2];
  const section = document.createElement('section');
  section.innerHTML = '<div class="heading"><div><p class="eyebrow">HOURLY TEMPERATURE</p><h2>12 月 9 日天气实况</h2></div><p>阜阳 · 截至 23:00</p></div><p>整点气温最低 -1.2°C，最高 5.1°C；23 时气温 -1.2°C。全天阴，0 个整点记录到降水，累计 0 mm。</p><div style="overflow-x:auto"><svg viewBox="0 0 800 260" role="img" aria-label="12月9日0时至23时整点气温变化曲线" style="width:100%;min-width:550px;height:auto"></svg></div><p class="note">根据<a href="https://open-meteo.com/">Open-Meteo 历史天气数据</a>（阜阳经纬度）绘制，整点气温为模式观测值，非全天极值。</p>';
  const anchor = document.querySelector('#archive');
  if (anchor) anchor.before(section);
  const svg = section.querySelector('svg'), ns = 'http://www.w3.org/2000/svg';
  function add(name, attrs, text) {
    const node = document.createElementNS(ns, name);
    for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
    if (text !== undefined) node.textContent = text;
    svg.appendChild(node);
  }
    add('line', { x1: 40, y1: 240.0, x2: 770, y2: 240.0, stroke: '#dce5dd' });
    add('text', { x: 8, y: 244.0, fill: '#64776a', 'font-size': 12 }, '-5°');
    add('line', { x1: 40, y1: 173.3, x2: 770, y2: 173.3, stroke: '#dce5dd' });
    add('text', { x: 8, y: 177.3, fill: '#64776a', 'font-size': 12 }, '0°');
    add('line', { x1: 40, y1: 106.7, x2: 770, y2: 106.7, stroke: '#dce5dd' });
    add('text', { x: 8, y: 110.7, fill: '#64776a', 'font-size': 12 }, '5°');
    add('line', { x1: 40, y1: 40.0, x2: 770, y2: 40.0, stroke: '#dce5dd' });
    add('text', { x: 8, y: 44.0, fill: '#64776a', 'font-size': 12 }, '10°');
  const pts = [[45.0, 160.0], [77.5, 158.7], [110.0, 157.3], [142.5, 157.3], [175.0, 158.7], [207.5, 161.3], [240.0, 166.7], [272.5, 176.0], [305.0, 176.0], [337.5, 158.7], [370.0, 142.7], [402.5, 126.7], [435.0, 117.3], [467.5, 110.7], [500.0, 105.3], [532.5, 105.3], [565.0, 112.0], [597.5, 129.3], [630.0, 145.3], [662.5, 154.7], [695.0, 164.0], [727.5, 173.3], [760.0, 184.0], [792.5, 189.3]];
  add('polyline', { points: pts.map(p => p.join(',')).join(' '), fill: 'none', stroke: '#e4874d', 'stroke-width': 3 });
  pts.forEach(([x, y2], i) => {
    add('circle', { cx: x, cy: y2, r: 3, fill: '#e4874d' });
    if (i % 3 === 0 || i === 23) {
      add('text', { x, y: 232, 'text-anchor': 'middle', fill: '#64776a', 'font-size': 12 }, String(i).padStart(2, '0') + ':00');
    }
  });
})();
