import * as d3 from 'https://cdn.jsdelivr.net/npm/d3@7.9.0/+esm';
import { cities, scenarios, warming } from './climate.mjs';

const colors = { 'SSP1-2.6': '#32966f', 'SSP2-4.5': '#e0a633', 'SSP5-8.5': '#de4321' };
const labels = { 'SSP1-2.6': 'Low', 'SSP2-4.5': 'Moderate', 'SSP5-8.5': 'High' };
const container = document.querySelector('#warming-chart');
const svg = d3.select(container).append('svg').attr('role', 'group').attr('aria-label', 'Linked city warming comparison. Focus a bar for its exact change; activate it to select that city.');
let state;
let scaleRows, scaleDomain;
function render() {
  if (!state?.rows.length) return;
  const width = Math.max(560, container.clientWidth || 1000);
  const left = 135, right = 125, top = 35, bottom = 55, height = 380;
  const records = cities.flatMap(city => {
    const rows = state.rows.filter(d => d.location === city);
    return state.scenarios.map(scenario => ({ city, scenario, ...warming(rows, scenario, state.year) }));
  });
  // Fix the scale across all years and scenario selections, with a true zero origin.
  if (scaleRows !== state.rows) {
    const allChanges = cities.flatMap(city => {
      const rows = state.rows.filter(d => d.location === city);
      return rows.map(d => warming(rows, d.scenario, d.year).change);
    });
    scaleDomain = [Math.min(0, d3.min(allChanges)), Math.max(0, d3.max(allChanges))];
    scaleRows = state.rows;
  }
  const x = d3.scaleLinear().domain(scaleDomain).nice().range([left, width - right]);
  const y = d3.scaleBand().domain(cities).range([top, height - bottom]).padding(0.2);
  const group = d3.scaleBand().domain(scenarios.filter(s => state.scenarios.includes(s))).range([0, y.bandwidth()]).padding(0.18);
  svg.attr('viewBox', `0 0 ${width} ${height}`);
  svg.selectAll('g.axis').data([null]).join('g').attr('class', 'axis').attr('transform', `translate(0,${height - bottom})`)
    .call(d3.axisBottom(x).ticks(width < 600 ? 4 : 8).tickFormat(d => `${d > 0 ? '+' : ''}${d}`));
  svg.selectAll('line.zero').data([null]).join('line').attr('class', 'zero').attr('x1', x(0)).attr('x2', x(0)).attr('y1', top).attr('y2', height - bottom).attr('stroke', '#777');
  svg.selectAll('text.axis-label').data([null]).join('text').attr('class', 'axis-label').attr('x', (left + width - right) / 2).attr('y', height - 10).attr('text-anchor', 'middle').text('Change from modeled 2015–2034 mean (°C)');
  svg.selectAll('text.city-name').data(cities).join('text').attr('class', 'city-name').attr('x', left - 12).attr('y', d => y(d) + y.bandwidth() / 2).attr('dy', '.35em').attr('text-anchor', 'end').attr('font-weight', d => d === state.location ? 700 : 400).text(d => d);
  function describe(d) { return `${d.city}, ${labels[d.scenario]} (${d.scenario}), ${state.year}: ${d.value.toFixed(2)} °C minus modeled 2015–2034 mean ${d.baseline.toFixed(2)} °C = ${d.change >= 0 ? '+' : ''}${d.change.toFixed(2)} °C.`; }
  const bars = svg.selectAll('rect.warming-bar').data(records, d => `${d.city}:${d.scenario}`).join('rect').attr('class', 'warming-bar')
    .attr('x', d => x(Math.min(0, d.change))).attr('y', d => y(d.city) + group(d.scenario))
    .attr('height', group.bandwidth())
    .attr('fill', d => colors[d.scenario]).attr('stroke', d => d.city === state.location ? '#202124' : 'none')
    .attr('tabindex', 0).attr('role', 'button').attr('aria-label', describe)
    .on('pointerenter focus', (event, d) => d3.select('#comparison-detail').text(describe(d)))
    .on('click keydown', (event, d) => {
      if (event.type === 'keydown' && !['Enter', ' '].includes(event.key)) return;
      event.preventDefault();
      document.dispatchEvent(new CustomEvent('city-selected', { detail: { city: d.city } }));
    });
  bars.interrupt().transition().duration(window.matchMedia && !window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 120 : 0)
    .attr('width', d => Math.abs(x(d.change) - x(0)));
  bars.selectAll('title').data(d => [d]).join('title').text(describe);
  svg.selectAll('text.bar-value').data(records, d => `${d.city}:${d.scenario}`).join('text').attr('class', 'bar-value')
    .attr('pointer-events', 'none').attr('x', d => x(Math.max(0, d.change)) + 6).attr('y', d => y(d.city) + group(d.scenario) + group.bandwidth() / 2).attr('dy', '.35em')
    .text(d => `${labels[d.scenario]} ${d.change >= 0 ? '+' : ''}${d.change.toFixed(2)}`);
  d3.select('#comparison-status').text(records.length ? `${state.year} · ${state.scenarios.length} pathways · same reference period and fixed scale for every city. Select a bar to change the line chart’s location.` : 'Select at least one emissions scenario above to display the comparison.');
  d3.select('#comparison-detail').text('Hover or focus a bar for its calculation. The outlined group is the selected temperature location.');
}
document.addEventListener('climate-state', event => { state = event.detail; render(); });
document.dispatchEvent(new CustomEvent('climate-state-request'));
new ResizeObserver(render).observe(container);
