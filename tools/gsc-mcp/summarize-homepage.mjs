import { readFile, writeFile, mkdir, appendFile } from 'node:fs/promises';
const dir = '.seo-cache/homepage-2026-10-20';
const out = 'content-drafts/homepage-research-2026-10-20';
await mkdir(out, { recursive: true });
const read = async (name) => JSON.parse(await readFile(`${dir}/${name}.json`, 'utf8'));
const fold = (s) => s.toLocaleLowerCase('az').replace(/[əüçşğöı]/g, (c) => ({ə:'e',ü:'u',ç:'c',ş:'s',ğ:'g',ö:'o',ı:'i'}[c])).trim().replace(/\s+/g,' ');
const csv = (rows) => '\uFEFF' + rows.map(row=>row.map(v=>`"${String(v ?? '').replaceAll('"','""')}"`).join(',')).join('\r\n')+'\r\n';
const current = (await read('current-query')).rows;
const extended = (await read('extended-query')).rows;
const target = r => /kardioloq|urek hekimi|kenan|kanan ahmadov/.test(fold(r.keys[0]));
const columns = ['query','clicks','impressions','ctr','position'];
const observed = [['period',...columns]];
for(const period of ['current','previous','extended']) {
  for(const r of (await read(`${period}-query`)).rows.filter(target)) observed.push([period,r.keys[0],r.clicks,r.impressions,r.ctr,r.position]);
}
await writeFile(`${out}/observed-target-queries.csv`,csv(observed));
const matrix=[['phrase','folded_cluster','intent','primary_url','current_exact_impressions','current_exact_clicks','90d_exact_impressions','evidence','placement']];
const seen=new Set();
for(const seed of ['kardioloq','ürək həkimi']) for(const geo of ['', 'Bakıda', 'Azərbaycanda']) for(const quality of ['', 'yaxşı', 'ən yaxşı']) {
  for(const phrase of [[geo,quality,seed].filter(Boolean).join(' '),fold([geo,quality,seed].filter(Boolean).join(' '))]) {
    if(seen.has(phrase)) continue;
    seen.add(phrase);
    const exact = current.find(r=>r.keys[0].toLocaleLowerCase('az')===phrase.toLocaleLowerCase('az'));
    const long = extended.find(r=>r.keys[0].toLocaleLowerCase('az')===phrase.toLocaleLowerCase('az'));
    matrix.push([phrase,fold(phrase),quality?'selection/commercial investigation':'local practitioner/appointment','https://kardio.az/',exact?.impressions??'',exact?.clicks??'',long?.impressions??'',exact?'observed_current':long?'observed_90d':'not_observed_in_returned_rows',quality?'FAQ selection criteria':geo==='Azərbaycanda'?'regional video access paragraph':'title/H1/intro naturally; ASCII tracked only']);
  }
}
await writeFile(`${out}/keyword-intent-map.csv`,csv(matrix));
const pairs=[['query','page','clicks','impressions','ctr','position']];
for(const r of (await read('current-query-page')).rows.filter(target)) pairs.push([...r.keys,r.clicks,r.impressions,r.ctr,r.position]);
await writeFile(`${out}/query-page-overlap.csv`,csv(pairs));
const baseline={analyzed_at:'2026-10-20',source:'Google Search Console API; type=web; dataState=final',property:'sc-domain:kardio.az',periods:{},inspection:{},limitations:['Returned queries omit anonymized data; absence is not zero demand.','Page/device/country dimensional reports differ; do not reconcile or mix their totals.','No volume, paid difficulty, geo-grid or GA4 conversion data.']};
for(const p of ['current','previous','extended']) {
 const total=await read(`${p}-total`), pages=await read(`${p}-page`);
 baseline.periods[p]={startDate:total.startDate,endDate:total.endDate,property:total.rows[0],homepage:pages.rows.find(r=>r.keys[0]==='https://kardio.az/'),queryRows:(await read(`${p}-query`)).rows.length,queryPageRows:(await read(`${p}-query-page`)).rows.length};
}
for(const p of ['homepage','haqqimda','xidmetler','kardioloji-check-up']) baseline.inspection[p]=(await read(`inspection-${p}`)).inspectionResult.indexStatusResult;
baseline.azProperty=(await read('current-country')).rows.find(r=>r.keys[0]==='aze');
baseline.azHomepage=(await read('current-az-homepage')).rows[0];
baseline.homepageDevice=(await read('current-homepage-device')).rows;
baseline.aggregationProbe=(await read('aggregation-probe'))['filtered-page'];
await writeFile(`${out}/baseline.json`,JSON.stringify(baseline,null,2));
const cache={cache_type:'homepage_research',analyzed_at:'2026-10-20',url:'https://kardio.az/',key_findings:['Homepage 17 clicks/818 impressions; kardioloq 0 clicks/32 impressions in global current data.','Homepage, about, services and check-up indexed with matching canonicals.','Low-volume brand page overlap does not establish harmful cannibalization.'],issues:['Identity/profile inconsistencies across directories.','Dimension-dependent GSC totals.'],recommendations:['Doctor-led homepage and distinct phone/video CTAs.','Measure page-only baseline consistently after deployment.'],tool_limitations:baseline.limitations};
await writeFile('.seo-cache/pages/homepage/page-analysis.json',JSON.stringify(cache,null,2)).catch(async e=>{if(e.code!=='ENOENT')throw e;await mkdir('.seo-cache/pages/homepage',{recursive:true});await writeFile('.seo-cache/pages/homepage/page-analysis.json',JSON.stringify(cache,null,2));});
if(!(await readFile('.gitignore','utf8')).includes('.seo-cache/')) await appendFile('.gitignore','\n# Local SEO evidence and shared skill cache\n.seo-cache/\n');
console.log(`Saved ${matrix.length-1} keyword variants, ${observed.length-1} observed query rows, ${pairs.length-1} overlaps and baseline.`);
