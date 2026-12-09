import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { periodMean, warming, cities, scenarios, averageCities } from '../climate.mjs';
const lines = readFileSync(new URL('../city_temperatures.csv', import.meta.url), 'utf8').trim().split('\n');
const keys = lines.shift().split(',');
const rows = lines.map(line => Object.fromEntries(line.split(',').map((value, i) => [keys[i], ['year', 'temperature_c'].includes(keys[i]) ? +value : value])));
test('published late-century claims match the CSV and independent arithmetic', () => {
  for (const [city, expected] of [['Shanghai', 3.79], ['Los Angeles', 3.48], ['Reykjavík', 2.48]]) {
    const local = rows.filter(d => d.location === city);
    const delta = periodMean(local, scenarios[2], 2081, 2100) - periodMean(local, scenarios[2], 2015, 2034);
    assert.equal(+delta.toFixed(2), expected);
  }
  const shanghai = rows.filter(d => d.location === 'Shanghai');
  assert.equal(+(periodMean(shanghai, scenarios[2], 2081, 2100) - periodMean(shanghai, scenarios[0], 2081, 2100)).toFixed(2), 3.03);
  assert.equal(+(warming(shanghai, scenarios[2], 2100).value - warming(shanghai, scenarios[0], 2100).value).toFixed(2), 3.57);
});
test('late-century temperature ranking differs from warming ranking', () => {
  const values = cities.map(city => {
    const local = rows.filter(d => d.location === city);
    const mean = periodMean(local, scenarios[2], 2081, 2100);
    return { city, mean, change: mean - periodMean(local, scenarios[2], 2015, 2034) };
  });
  assert.equal(values.toSorted((a,b) => b.mean-a.mean)[0].city, 'Los Angeles');
  assert.equal(values.toSorted((a,b) => b.change-a.change)[0].city, 'Shanghai');
  assert.equal(values.find(d=>d.city==='Los Angeles').mean.toFixed(2), '23.10');
  assert.equal(values.find(d=>d.city==='Shanghai').mean.toFixed(2), '21.72');
});
test('all years and scenarios use a complete, scenario-specific reference period', () => {
  for (const city of cities) {
    const local = rows.filter(d => d.location === city);
    for (const scenario of scenarios) {
      const reference = local.filter(d => d.scenario === scenario && d.year <= 2034).reduce((a, d) => a + d.temperature_c, 0) / 20;
      for (let year = 2015; year <= 2100; year++) {
        const result = warming(local, scenario, year);
        assert.equal(result.baseline, reference);
        assert.equal(result.change, local.find(d => d.scenario === scenario && d.year === year).temperature_c - reference);
      }
      assert(Math.abs(local.filter(d => d.scenario === scenario && d.year <= 2034).reduce((a, d) => a + warming(local, scenario, d.year).change, 0)) < 1e-10);
    }
  }
});
test('missing, duplicate, and nonnumeric averaging inputs are rejected', () => {
  const local = rows.filter(d => d.location === 'Shanghai');
  assert.throws(() => periodMean(local.slice(1), scenarios[0], 2015, 2034));
  assert.throws(() => periodMean([...local, local[0]], scenarios[0], 2015, 2034));
  assert.throws(() => warming(local, scenarios[0], 2101));
  assert.throws(() => periodMean(local.map((d, i) => i === 0 ? { ...d, temperature_c: NaN } : d), scenarios[0], 2015, 2034));
});

test('city averages use all three sourced locations for every scenario and year', () => {
  const averages = averageCities(rows);
  assert.equal(averages.length, 258);
  for (const average of averages) {
    const values = rows.filter(d => d.year === average.year && d.scenario === average.scenario);
    assert.equal(values.length, 3);
    assert.equal(average.temperature_c, values.reduce((sum, d) => sum + d.temperature_c, 0) / 3);
  }
  assert.equal(averages.find(d => d.year === 2100 && d.scenario === 'SSP5-8.5').temperature_c.toFixed(2), '17.90');
  assert.throws(() => averageCities(rows.slice(1)));
});
