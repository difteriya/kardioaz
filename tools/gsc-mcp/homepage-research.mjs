import { google } from 'googleapis';
import { mkdir, writeFile } from 'node:fs/promises';

// Read-only collection. Credentials and authentication responses are never logged.
const auth = new google.auth.GoogleAuth({
  keyFile: 'C:/Users/User/.secrets/kardio-gsc.json',
  scopes: ['https://www.googleapis.com/auth/webmasters.readonly'],
});
const api = google.searchconsole({ version: 'v1', auth });
const siteUrl = 'sc-domain:kardio.az';
const dir = '.seo-cache/homepage-2026-10-20';
process.on('unhandledRejection', (error) => {
  console.error(`Read-only collection failed: ${error.code ?? 'unknown'}; status ${error.response?.status ?? 'unavailable'}`);
  process.exitCode = 1;
});
await mkdir(dir, { recursive: true });
const periods = {
  current: ['2026-09-20', '2026-10-17'],
  previous: ['2026-08-23', '2026-09-19'],
  extended: ['2026-07-20', '2026-10-17'],
};
for (const [period, [startDate, endDate]] of process.argv.includes('--segments-only') ? [] : Object.entries(periods)) {
  for (const dimensions of [[], ['query'], ['page'], ['query', 'page']]) {
    const rows = [];
    for (let startRow = 0; ; startRow += 25000) {
      const { data } = await api.searchanalytics.query({ siteUrl, requestBody: {
        startDate, endDate, dimensions, type: 'web', dataState: 'final', rowLimit: 25000, startRow,
      }});
      rows.push(...(data.rows ?? []));
      if ((data.rows?.length ?? 0) < 25000) break;
    }
    const name = dimensions.join('-') || 'total';
    await writeFile(`${dir}/${period}-${name}.json`, JSON.stringify({ siteUrl, startDate, endDate, dimensions, rows }, null, 2));
    console.log(`${period} ${name}: ${rows.length} rows${!dimensions.length ? ` ${JSON.stringify(rows)}` : ''}`);
  }
}
for (const path of process.argv.includes('--segments-only') ? [] : ['/', '/haqqimda', '/xidmetler', '/kardioloji-check-up']) {
  const { data } = await api.urlInspection.index.inspect({ requestBody: {siteUrl, inspectionUrl: `https://kardio.az${path}`, languageCode: 'en-US'} });
  await writeFile(`${dir}/inspection-${path.replaceAll('/', '') || 'homepage'}.json`, JSON.stringify(data, null, 2));
  console.log(`inspection ${path}: ${data.inspectionResult?.indexStatusResult?.coverageState}`);
}
if (!process.argv.includes('--segments-only')) {
  const { data } = await api.sitemaps.list({ siteUrl });
  await writeFile(`${dir}/sitemaps.json`, JSON.stringify(data, null, 2));
  console.log(`sitemaps: ${data.sitemap?.length ?? 0}`);
}
for (const [name, dimensions, filters] of [
  ['country', ['country'], []],
  ['homepage-device', ['device'], [{ dimension: 'page', operator: 'equals', expression: 'https://kardio.az/' }]],
  ['az-query-page', ['query', 'page'], [{ dimension: 'country', operator: 'equals', expression: 'aze' }]],
  ['az-homepage', [], [{ dimension: 'country', operator: 'equals', expression: 'aze' }, { dimension: 'page', operator: 'equals', expression: 'https://kardio.az/' }]],
]) {
  const { data } = await api.searchanalytics.query({ siteUrl, requestBody: {
    startDate: periods.current[0], endDate: periods.current[1], type: 'web', dataState: 'final', dimensions,
    rowLimit: 25000, dimensionFilterGroups: filters.length ? [{ filters }] : undefined,
  }});
  await writeFile(`${dir}/current-${name}.json`, JSON.stringify({ siteUrl, startDate: periods.current[0], endDate: periods.current[1], dimensions, filters, ...data }, null, 2));
  console.log(`${name}: ${data.rows?.length ?? 0} rows`);
}
