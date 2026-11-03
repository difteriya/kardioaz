// Rebuild after changing site copy. Only public UI source is read; never CMS articles or patient data.
import ts from 'typescript';
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
process.chdir(fileURLToPath(new URL('../', import.meta.url)));
const files = ['app/page.tsx','app/haqqimda/page.tsx','app/xidmetler/page.tsx','app/kardioloji-check-up/page.tsx','app/elaqe/page.tsx','components/ecg-form.tsx','components/risk-calculator.tsx','components/video-background.tsx','components/site-header.tsx','components/site-footer.tsx','components/booking-button.tsx','components/consultation-callout.tsx','components/cookie-banner.tsx','lib/site.ts','lib/risk.ts'];
const values = new Set();
for (const file of files) {
 const source = ts.createSourceFile(file,readFileSync(file,'utf8'),ts.ScriptTarget.Latest,true,file.endsWith('tsx') ? ts.ScriptKind.TSX : ts.ScriptKind.TS);
 function visit(node) {
  if (ts.isJsxText(node) || ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) {
   const text = node.text.replace(/\s+/g,' ').trim();
   if ((ts.isJsxText(node) && /[\p{L}]/u.test(text) || /[əğıİşçöüƏĞŞÇÖÜ]/u.test(text)) && !text.startsWith('/') && !text.includes('className=')) values.add(text);
  }
  ts.forEachChild(node,visit);
 }
 visit(source);
}
// Also include public translation keys supplied as display props or shared labels.
const messages = JSON.parse(readFileSync('lib/site-messages.json','utf8'));
for (const key of Object.keys(messages.en)) values.add(key);
writeFileSync('lib/site-catalog.json',JSON.stringify([...values].sort(),null,2)+'\n');
console.log(`${values.size} public site strings`);
