const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const ts = require('typescript');
const path = require('node:path');
function load(file) {
  const exports = {};
  vm.runInNewContext(ts.transpileModule(fs.readFileSync(path.join(__dirname,'..',file),'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true } }).outputText, { exports, require: name => name === 'server-only' ? {} : require(name), Buffer });
  return exports;
}
const {calculateRisk} = load('lib/risk.ts');
const input = {sex:'m',age:55,sbp:120,tc:213,hdl:50,unit:'mgdl',treated:false,smoker:false,diabetes:false,knownCvd:false};
const male = calculateRisk(input), female = calculateRisk({...input,sex:'f'});
assert(male > 10 && male < 11);
assert(female > 5 && female < 6);
assert(Math.abs(male - calculateRisk({...input,tc:213/38.67,hdl:50/38.67,unit:'mmol'})) < 1e-10);
for (const sex of ['m','f']) for (const treated of [true,false]) for (const smoker of [true,false]) for (const diabetes of [true,false]) {
  const value=calculateRisk({...input,sex,treated,smoker,diabetes}); assert(value>0 && value<100);
}
for (const change of [{age:29},{age:75},{age:30.5},{sbp:89},{sbp:201},{tc:NaN},{hdl:Infinity},{hdl:220},{knownCvd:true}]) assert.throws(()=>calculateRisk({...input,...change}));
const {validateEcgFile,ECG_MAX_BYTES}=load('lib/ecg-validation.ts');
assert.throws(()=>validateEcgFile(Buffer.from('not a pdf'),'fake.pdf','application/pdf'));
assert.throws(()=>validateEcgFile(Buffer.from('%PDF-1.7\n/JavaScript\n%%EOF'),'active.pdf','application/pdf'));
assert.throws(()=>validateEcgFile(Buffer.from('%PDF-1.7\n%%EOF'),'fake.png','image/png'));
assert.throws(()=>validateEcgFile(Buffer.alloc(ECG_MAX_BYTES+1),'large.pdf','application/pdf'));
assert.equal(validateEcgFile(Buffer.from('%PDF-1.7\n%%EOF'),'example.pdf','application/pdf'),'application/pdf'); // Structural parser and AV additionally run in the server route.
const messages=JSON.parse(fs.readFileSync(path.join(__dirname,'../lib/site-messages.json'),'utf8'));
const catalog=JSON.parse(fs.readFileSync(path.join(__dirname,'../lib/site-catalog.json'),'utf8'));
for(const locale of ['en','ru']) for(const source of catalog) assert(messages[locale][source],`Missing ${locale}: ${source}`);
assert.equal(messages.en['Kardioqrammanı göndər'],'Send your ECG');
console.log(`Risk ranges, unit equivalence, contraindications, file rejection and ${catalog.length} EN/RU text pairs passed. Reference male=${male.toFixed(5)}, female=${female.toFixed(5)}.`);
async function structuralTests() {
  const {validateEcgStructure}=load('lib/ecg-structure.ts');
  const {PDFDocument,PDFName,PDFString}=require('pdf-lib');
  const pdf=await PDFDocument.create();pdf.addPage();
  await validateEcgStructure(Buffer.from(await pdf.save()),'application/pdf');
  pdf.catalog.set(PDFName.of('OpenAction'),pdf.context.obj({S:'JavaScript',JS:PDFString.of('alert(1)')}));
  await assert.rejects(()=>validateEcgStructure(Buffer.alloc(0),'application/pdf'));
  const active=Buffer.from(await pdf.save());
  await assert.rejects(()=>validateEcgStructure(active,'application/pdf'));
  await assert.rejects(()=>validateEcgStructure(Buffer.from('%PDF-1.7\n%%EOF'),'application/pdf'));
  const sharp=require('sharp'), png=await sharp({create:{width:2,height:2,channels:3,background:'#ffffff'}}).png().toBuffer();
  await validateEcgStructure(png,'image/png');
  await assert.rejects(()=>validateEcgStructure(png.subarray(0,24),'image/png'));
  console.log('Synthetic PDF/image decode, corrupt file and active PDF rejection passed. No patient data used.');
}
structuralTests().catch(e=>{console.error(e);process.exitCode=1;});
