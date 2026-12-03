import * as d3 from 'https://cdn.jsdelivr.net/npm/d3@7.9.0/+esm';

import { periodMean } from './climate.mjs';

// Vis settings
const colors = {
  "SSP1-2.6": "#32966f",
  "SSP2-4.5": "#e0a633",
  "SSP5-8.5": "#de4321"
};

const names = {
  "SSP1-2.6": "Low Emissions",
  "SSP2-4.5": "Moderate Emissions",
  "SSP5-8.5": "High Emissions"
};

let data = [];
let active = new Set(Object.keys(names));
let selectedYear = 2100;
let selectedLocation = 'global';
let cityRows = [];
function publishState() {
  document.dispatchEvent(new CustomEvent('climate-state', { detail: { year: selectedYear, location: locationNames[selectedLocation], scenarios: [...active], rows: cityRows } }));
}
document.addEventListener('climate-state-request', publishState);
const locationNames = { global: 'Global Average', shanghai: 'Shanghai', 'los-angeles': 'Los Angeles', reykjavik: 'Reykjavík' };
const dataByLocation = {};

const margin = { top: 25, right: 30, bottom: 60, left: 75 };
let width = 1050 - margin.left - margin.right;
let height = 600 - margin.top - margin.bottom;

// Create SVG
const svg = d3.select("#chart")
  .append("svg")
  .attr("viewBox", `0 0 1050 600`)
  .attr("role", "img")
  .attr("aria-label", "Annual temperature values for three emissions scenarios. Use the scenario buttons and year slider for detailed values.");

const chart = svg.append("g")
  .attr("transform", `translate(${margin.left},${margin.top})`);

// Scales
const x = d3.scaleLinear()
  .domain([2015, 2100])
  .range([0, width]);

const y = d3.scaleLinear()
  .range([height, 0]);

// Axes
const xAxis = chart.append("g")
  .attr("transform", `translate(0,${height})`);

const yAxis = chart.append("g");

chart.append("text").attr("class", "x-label")
  .attr("x", width / 2)
  .attr("y", height + 45)
  .attr("text-anchor", "middle")
  .text("Year");

chart.append("text").attr("class", "y-label")
  .attr("transform", "rotate(-90)")
  .attr("x", -height / 2)
  .attr("y", -50)
  .attr("text-anchor", "middle")
  .text("Global Temperature (°C)");

// Grid
const grid = chart.append("g").attr("class", "grid");

// Lines
const line = d3.line()
  .x(d => x(d.year))
  .y(d => y(d.temperature_c));

const lateWindow = chart.append('rect').attr('class', 'late-window').attr('fill', '#185b8a').attr('opacity', 0.05);
const lateLabel = chart.append('text').attr('class', 'window-label').attr('text-anchor', 'end').attr('y', 0).text('2081–2100 mean');
const lines = chart.append("g").attr('class', 'temperature-lines');

const hoverLine = chart.append("line")
  .attr("stroke", "#333")
  .attr("stroke-dasharray", "4,4")
  .style("display", "none");

const infoBox = chart.append("g")
  .style("display", "none")
  .attr("pointer-events", "none")
  .attr("transform", `translate(${width - 220}, 10)`);

infoBox.append("rect")
  .attr("width", 210)
  .attr("height", 100)
  .attr("rx", 8)
  .attr("fill", "#484747")
  .attr("opacity", 0.95);

const infoText = infoBox.append("text")
  .attr("x", 12)
  .attr("y", 22)
  .attr("fill", "white")
  .style("font-size", "12px");

// Update vis based on filtering
function updateChart() {
  const visible = data.filter(d => active.has(d.scenario));

  d3.select('#chart-status').text(visible.length ? '' : 'Select at least one emissions scenario.');
  hoverLine.style('display', 'none');
  infoBox.style('display', 'none');
  xAxis.call(d3.axisBottom(x).tickFormat(d3.format("d")).ticks(width < 500 ? 4 : 10));
  yAxis.call(d3.axisLeft(y));
  grid.call(d3.axisLeft(y).tickSize(-width).tickFormat(""));

  const paths = lines.selectAll("path")
    .data([...active], d => d);

  paths.exit().remove();

  paths.enter()
    .append("path")
    .merge(paths)
    .attr("fill", "none")
    .attr("stroke", d => colors[d])
    .attr("stroke-width", 2.5)
    .attr("stroke-dasharray", d => d === "SSP2-4.5" ? "8,4" : d === "SSP5-8.5" ? "2,4" : null)
    .attr("d", scenario =>
      line(data.filter(d => d.scenario === scenario)
        .sort((a, b) => a.year - b.year))
    );

  lateWindow.attr('x', x(2081)).attr('width', x(2100) - x(2081)).attr('height', height);
  lateLabel.attr('x', width).attr('y', -9);
  inspectYear(selectedYear);
}

// Hover
const overlay = chart.append("rect")
  .attr("width", width)
  .attr("height", height)
  .attr("fill", "transparent");

function inspectYear(year, showTooltip = false) {
  selectedYear = year;
  d3.select('#inspect-year').property('value', year);
  d3.select('#selected-year').text(year);
  const points = data.filter(d => active.has(d.scenario) && d.year === year);
  d3.select('#year-values').selectAll('li').data(points, d => d.scenario).join('li')
    .style('--scenario-color', d => colors[d.scenario])
    .text(d => `${names[d.scenario]} (${d.scenario}): ${d.temperature_c.toFixed(2)} °C`);
  hoverLine.style('display', points.length ? null : 'none')
    .attr('x1', x(year)).attr('x2', x(year)).attr('y1', 0).attr('y2', height);
  infoBox.style('display', showTooltip && points.length ? null : 'none');
  infoText.selectAll('tspan').data([`${locationNames[selectedLocation]} · ${year}`, ...points.map(d => `${names[d.scenario]}: ${d.temperature_c.toFixed(2)} °C`)])
    .join('tspan').attr('x', 12).attr('dy', (d, i) => i === 0 ? 0 : 20).text(d => d);
  infoBox.select('rect').attr('height', 35 + points.length * 20);
  d3.select('#futures-location').text(locationNames[selectedLocation]);
  const low = data.find(d => d.year === year && d.scenario === 'SSP1-2.6');
  const high = data.find(d => d.year === year && d.scenario === 'SSP5-8.5');
  if (selectedLocation !== 'global' && low && high) {
    const difference = high.temperature_c - low.temperature_c;
    d3.select('#future-summary').text(`${year}: low ${low.temperature_c.toFixed(2)} °C → high ${high.temperature_c.toFixed(2)} °C. The high pathway is ${Math.abs(difference).toFixed(2)} °C ${difference >= 0 ? 'warmer' : 'cooler'} in this annual projection.`);
    const gap = periodMean(data, 'SSP5-8.5', 2081, 2100) - periodMean(data, 'SSP1-2.6', 2081, 2100);
    d3.select('#line-annotation').text(`Shaded window: average temperature in 2081–2100 is ${gap.toFixed(2)} °C higher under high than low emissions near ${locationNames[selectedLocation]}. The full-data comparison remains independent of hidden lines.`);
  } else {
    d3.select('#future-summary').text('Select a sourced city to compare two possible futures. The legacy global series is excluded because its provenance is unverified.');
    d3.select('#line-annotation').text('Legacy global data: source and temperature baseline unverified. The shaded region marks 2081–2100; no scientific takeaway is calculated from this series.');
  }
  publishState();
}

overlay.on('pointermove pointerdown', event => {
  if (!data.length) return;
  const [mouseX, mouseY] = d3.pointer(event, chart.node());
  const year = Math.max(x.domain()[0], Math.min(x.domain()[1], Math.round(x.invert(mouseX))));
  infoBox.attr('transform', `translate(${Math.max(0, Math.min(width - 210, mouseX + 15))},${Math.max(0, Math.min(height - 100, mouseY + 15))})`);
  inspectYear(year, true);
}).on('pointerleave', () => infoBox.style('display', 'none'));

d3.select('#inspect-year').on('input', event => inspectYear(+event.target.value));

// Scenario filters
d3.selectAll(".scenario-button").on("click", function() {
  const scenario = this.dataset.scenario;

  if (active.has(scenario)) {
    active.delete(scenario);
    this.classList.remove("active");
  } else {
    active.add(scenario);
    this.classList.add("active");
  }

  this.setAttribute("aria-pressed", active.has(scenario));
  updateChart();
});

function resizeChart() {
  if (!data.length) return;
  const outerWidth = document.querySelector('#chart').clientWidth || 1050;
  const outerHeight = outerWidth < 600 ? 340 : 420;
  width = Math.max(180, outerWidth - margin.left - margin.right);
  height = outerHeight - margin.top - margin.bottom;
  svg.attr('viewBox', `0 0 ${width + margin.left + margin.right} ${outerHeight}`);
  x.range([0, width]);
  y.range([height, 0]);
  xAxis.attr('transform', `translate(0,${height})`);
  chart.select('.x-label').attr('x', width / 2).attr('y', height + 45);
  chart.select('.y-label').attr('x', -height / 2);
  overlay.attr('width', width).attr('height', height);
  updateChart();
}

function setLocation(location) {
  if (!dataByLocation[location]) return;
  selectedLocation = location;
  d3.select('#temperature-location').property('value', location);
  data = dataByLocation[location];
  const years = d3.extent(data, d => d.year);
  x.domain(years);
  const [minTemp, maxTemp] = d3.extent(location === 'global' ? data : cityRows, d => d.temperature_c);
  const padding = Math.max((maxTemp - minTemp) * 0.12, 0.1);
  y.domain([minTemp - padding, maxTemp + padding]).nice();
  selectedYear = Math.max(years[0], Math.min(years[1], selectedYear));
  d3.select('#inspect-year').attr('min', years[0]).attr('max', years[1]).property('disabled', false);
  d3.selectAll('.scenario-button').property('disabled', false);
  d3.select('#chart-status').attr('role', 'status');
  d3.select('#temperature-heading').text(`${locationNames[location]}: three emissions scenarios`);
  chart.select('.y-label').text('Temperature (°C)');
  svg.attr('aria-label', `${locationNames[location]} annual temperature projections. Use the scenario buttons and year slider for detailed values.`);
  const source = d3.select('#temperature-source');
  if (location === 'global') {
    source.text('Legacy Global Average · original dataset with unverified provider, model, and baseline. Excluded from scientific takeaways and city comparisons.');
  } else {
    source.text(`World Bank CCKP · annual mean temperature · multi-model median · 0.25° grid near ${locationNames[location]} (${data[0].grid_latitude}°, ${data[0].grid_longitude}°), not a neighborhood forecast. `);
    source.append('a').attr('href', 'https://worldbank.github.io/climateknowledgeportal/README.html').text('Source');
  }
  resizeChart();
}

d3.select('#temperature-location').on('change', event => {
  setLocation(event.target.value);
  if (event.target.value !== 'global') document.dispatchEvent(new CustomEvent('city-selected', { detail: { city: locationNames[event.target.value] } }));
});
document.addEventListener('city-selected', event => {
  const key = Object.keys(locationNames).find(key => locationNames[key] === event.detail.city);
  if (key && key !== selectedLocation) setLocation(key);
});

// Reject malformed data rather than silently dropping scenario values.
try {
  const globalData = await d3.csv('all_scenarios.csv', d => ({
    year: d.year?.trim() ? +d.year : NaN,
    temperature_c: d.global_temp_c?.trim() ? +d.global_temp_c : NaN,
    scenario: d.scenario?.trim(),
  }));
  if (!globalData.length || globalData.some(d => !Number.isInteger(d.year) || !Number.isFinite(d.temperature_c) || !Object.hasOwn(names, d.scenario)) ||
      new Set(globalData.map(d => `${d.scenario}:${d.year}`)).size !== globalData.length ||
      Object.keys(names).some(scenario => !globalData.some(d => d.scenario === scenario)) ||
      d3.min(globalData, d => d.year) === d3.max(globalData, d => d.year)) {
    throw new Error('Invalid scenario data');
  }
  dataByLocation.global = globalData;
  setLocation('global');
} catch {
  d3.select('#chart-status').attr('role', 'alert').text('Global temperature data could not be loaded or validated. Please reload the page.');
  d3.select('#inspect-year').property('disabled', true);
  d3.selectAll('.scenario-button').property('disabled', true);
  d3.select('#temperature-location option[value="global"]').property('disabled', true);
}

try {
  const cityData = await d3.csv('city_temperatures.csv', d => ({
    ...d,
    year: +d.year,
    temperature_c: d.temperature_c?.trim() ? +d.temperature_c : NaN,
    grid_latitude: +d.grid_latitude,
    grid_longitude: +d.grid_longitude,
  }));
  const cityNames = Object.values(locationNames).slice(1);
  if (cityData.length !== 774 || cityData.some(d => !cityNames.includes(d.location) || !Object.hasOwn(names, d.scenario) ||
      !Number.isInteger(d.year) || d.year < 2015 || d.year > 2100 || !Number.isFinite(d.temperature_c) ||
      Math.abs(d.temperature_c) > 100 || !Number.isFinite(d.grid_latitude) || !Number.isFinite(d.grid_longitude)) ||
      new Set(cityData.map(d => `${d.location}:${d.scenario}:${d.year}`)).size !== 774) {
    throw new Error('Incomplete city projections');
  }
  cityRows = cityData;
  for (const [key, name] of Object.entries(locationNames).slice(1)) {
    dataByLocation[key] = cityData.filter(d => d.location === name);
    d3.select(`#temperature-location option[value="${key}"]`).property('disabled', false).text(name);
  }
  const shanghai = cityRows.filter(d => d.location === 'Shanghai');
  const gap = periodMean(shanghai, 'SSP5-8.5', 2081, 2100) - periodMean(shanghai, 'SSP1-2.6', 2081, 2100);
  const changes = ['Shanghai', 'Los Angeles', 'Reykjavík'].map(city => {
    const rows = cityRows.filter(d => d.location === city);
    return { city, change: periodMean(rows, 'SSP5-8.5', 2081, 2100) - periodMean(rows, 'SSP5-8.5', 2015, 2034) };
  }).sort((a, b) => a.change - b.change);
  d3.select('#takeaway').text(`Near Shanghai, the high-emissions pathway averages ${gap.toFixed(2)} °C warmer than the low pathway in 2081–2100. Across our three grid cells, high-pathway late-century temperature increases relative to each cell’s modeled 2015–2034 mean range from ${changes[0].change.toFixed(2)} °C near ${changes[0].city} to ${changes[2].change.toFixed(2)} °C near ${changes[2].city}. Different starting climates, substantial change in all three places.`);
  setLocation('shanghai');
} catch {
  d3.select('#takeaway').text('The sourced city projections are unavailable; no substitute temperature comparison is shown.');
  d3.select('#comparison-status').attr('role', 'alert').text('City climate data could not be loaded or validated.');
  for (const [key, name] of Object.entries(locationNames).slice(1)) {
    d3.select(`#temperature-location option[value="${key}"]`).property('disabled', true).text(`${name} — temperature data unavailable`);
  }
}
new ResizeObserver(resizeChart).observe(document.querySelector('#chart'));
