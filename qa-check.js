const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');
const required = ['About','Capabilities','S&AI','Selected','Education','contact'];
const failures = required.filter(item => !html.includes(item));
if (failures.length) { console.error(`Missing required portfolio content: ${failures.join(', ')}`); process.exit(1); }
const script = fs.readFileSync('script.js','utf8');
if ((script.match(/R30-T0[3-4][0-9]/g) || []).length < 10 || (script.match(/\['(?:83|84|85|86|87|88|89|90|91|92)'/g) || []).length < 10) { console.error('Contribution inventory incomplete'); process.exit(1); }
console.log('Content QA passed: six rubric sections and ten contribution records are present.');
