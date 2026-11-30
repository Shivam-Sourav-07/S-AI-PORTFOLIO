const fs = require('fs');
const { execFileSync } = require('child_process');

execFileSync(process.execPath, ['qa-check.js'], { stdio: 'inherit' });
fs.mkdirSync('dist', { recursive: true });
for (const file of ['index.html', 'styles.css', 'script.js']) fs.copyFileSync(file, `dist/${file}`);
console.log('Static site prepared in dist/.');
