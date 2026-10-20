import { google } from 'googleapis';
import { writeFile } from 'node:fs/promises';
process.on('unhandledRejection', (e) => { console.error(`Read-only probe failed: ${e.code ?? 'unknown'}`); process.exitCode = 1; });
const auth = new google.auth.GoogleAuth({keyFile:'C:/Users/User/.secrets/kardio-gsc.json',scopes:['https://www.googleapis.com/auth/webmasters.readonly']});
const api=google.searchconsole({version:'v1',auth});
const results={};
for(const [name,dimensions,filter] of [
  ['page-device',['page','device'],false],
  ['page-country',['page','country'],false],
  ['filtered-page',['page'],true],
]) {
  const {data}=await api.searchanalytics.query({siteUrl:'sc-domain:kardio.az',requestBody:{startDate:'2026-09-20',endDate:'2026-10-17',dataState:'final',type:'web',dimensions,rowLimit:25000,aggregationType:'byPage',dimensionFilterGroups:filter?[{filters:[{dimension:'page',operator:'equals',expression:'https://kardio.az/'}]}]:undefined}});
  results[name]=data;
  console.log(name,JSON.stringify(data.rows?.filter(r=>r.keys[0]==='https://kardio.az/')));
}
await writeFile('.seo-cache/homepage-2026-10-20/aggregation-probe.json',JSON.stringify(results,null,2));
