import * as d3 from 'https://cdn.jsdelivr.net/npm/d3@7.9.0/+esm';
import * as topojson from 'https://cdn.jsdelivr.net/npm/topojson-client@3/+esm';

const container = document.querySelector('#city-map');

const expectedCities = ['Shanghai', 'Los Angeles', 'Reykjavík'];
let selectedCity = 'Shanghai';

const svg = d3.select(container)
  .append('svg')
  .attr('role', 'group')
  .attr('aria-label', 'Interactive map showing annual PM2.5 levels in Shanghai, Los Angeles, and Reykjavík');

const mapGroup = svg.append('g');
const cityGroup = svg.append('g');

async function drawMap() {
  try {
    // Load PM2.5 data
    const cities = await d3.csv('city_pm25.csv', row => ({
      city: row.city,
      year: +row.year,
      pm25: row.pm25_ug_m3?.trim() ? +row.pm25_ug_m3 : NaN
    }));

    if (
      cities.length !== 3 ||
      new Set(cities.map(d => d.city)).size !== 3 ||
      cities.some(d =>
        !expectedCities.includes(d.city) ||
        d.year !== 2023 ||
        !Number.isFinite(d.pm25) ||
        d.pm25 < 0
      )
    ) {
      throw new Error('Invalid city PM2.5 data');
    }

    // City coordinates
    const locations = {
      'Shanghai': [121.4737, 31.2304],
      'Los Angeles': [-118.2437, 34.0522],
      'Reykjavík': [-21.9426, 64.1466]
    };

    cities.forEach(d => {
      d.coordinates = locations[d.city];
    });

    // Load world map
    const world = await d3.json(
      'https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json'
    );

    const countries = topojson.feature(
      world,
      world.objects.countries
    );

    function render() {
      const width = container.clientWidth || 700;
      const height = Math.max(280, width * 0.48);

      svg.attr('viewBox', `0 0 ${width} ${height}`);

      const projection = d3.geoNaturalEarth1()
        .fitSize([width, height], countries);

      const path = d3.geoPath(projection);

      // Draw countries
      mapGroup.selectAll('path')
        .data(countries.features)
        .join('path')
        .attr('class', 'country')
        .attr('d', path);

      const markers = cityGroup.selectAll('circle.city-marker')
        .data(cities, d => d.city)
        .join('circle')
        .attr('class', 'city-marker')
        .attr('cx', d => projection(d.coordinates)[0])
        .attr('cy', d => projection(d.coordinates)[1])
        .attr('r', 9)
        .attr('tabindex', 0).attr('role', 'button')
        .attr('aria-label', d => `Select ${d.city}; 2023 PM2.5 ${d.pm25.toFixed(1)} micrograms per cubic meter`)
        .on('click keydown', (event, d) => {
          if (event.type === 'keydown' && !['Enter', ' '].includes(event.key)) return;
          event.preventDefault();
          document.dispatchEvent(new CustomEvent('city-selected', { detail: { city: d.city } }));
        })
        .on('mouseover focus', (event, d) => {
            d3.select('#map-city-info')
            .text(`${d.city}: ${d.pm25.toFixed(1)} µg/m³ annual PM2.5 in 2023.`);
        })
        .on('mouseout blur', () => {
            d3.select('#map-city-info')
            .text('Hover over a city to see its 2023 PM2.5 level.');
        });

      // Show city name and PM2.5 value when hover over
      markers.selectAll('title').remove();

      markers.append('title')
        .text(d => `${d.city}: ${d.pm25.toFixed(1)} µg/m³ (2023)`);

      // Add city labels
      cityGroup.selectAll('text.city-label')
        .data(cities, d => d.city)
        .join('text')
        .attr('class', 'city-label')
        .attr('x', d => projection(d.coordinates)[0] + 10)
        .attr('y', d => projection(d.coordinates)[1] - 10)
        .text(d => d.city);

      updateSelection();
    }

    function updateSelection() {
      cityGroup.selectAll('circle.city-marker')
        .classed('selected', d => d.city === selectedCity);

      cityGroup.selectAll('text.city-label')
        .classed('selected-label', d => d.city === selectedCity);
    }

    function selectCity(city) {
      selectedCity = city;
      updateSelection();
    }

    // Listen for selections from the PM2.5 chart
    document.addEventListener('city-selected', event => {
      selectCity(event.detail.city);
    });

    selectedCity = document.querySelector('#city-select').value;
    render();

    // Resize map
    new ResizeObserver(render).observe(container);

  } catch (error) {
    console.error('Map error:', error);

    d3.select(container)
      .text('The map could not be loaded.');
  }
}

drawMap();