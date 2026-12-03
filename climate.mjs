// Shared calculations use the sourced city data, never the legacy global series.
export const scenarios = ['SSP1-2.6', 'SSP2-4.5', 'SSP5-8.5'];
export const cities = ['Shanghai', 'Los Angeles', 'Reykjavík'];
export function periodMean(rows, scenario, start, end) {
  const values = rows.filter(d => d.scenario === scenario && d.year >= start && d.year <= end);
  if (values.length !== end - start + 1 || new Set(values.map(d => d.year)).size !== values.length ||
      values.some(d => !Number.isFinite(d.temperature_c))) throw new Error('Incomplete averaging period');
  return values.reduce((sum, d) => sum + d.temperature_c, 0) / values.length;
}
export function warming(rows, scenario, year) {
  const value = rows.find(d => d.scenario === scenario && d.year === year);
  if (!value || !Number.isFinite(value.temperature_c)) throw new Error('Missing annual value');
  const baseline = periodMean(rows, scenario, 2015, 2034);
  return { value: value.temperature_c, baseline, change: value.temperature_c - baseline };
}
