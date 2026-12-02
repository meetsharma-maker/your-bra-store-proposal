// Rebuild ../index.html from template.html + the captured test-theme screens in ./frames
// Usage (from the repo root): node source/build.js
const fs = require('fs'), path = require('path');
const dir = path.join(__dirname, 'frames');
const man = JSON.parse(fs.readFileSync(path.join(dir, 'manifest.json'), 'utf8'));
for (const k of Object.keys(man)) for (const d of ['d', 'm']) (man[k][d] || []).forEach(f => { f.img = 'data:image/webp;base64,' + fs.readFileSync(path.join(dir, f.img)).toString('base64'); });
const TT = 'https://www.yourbrastore.com/?_ab=0&amp;_fd=0&amp;_sc=1&amp;preview_theme_id=167147929839';
const t = fs.readFileSync(path.join(__dirname, 'template.html'), 'utf8').split('__TT__').join(TT);
const json = JSON.stringify(man).replace(/<\/script/gi, '<\\/script').replace(/<!--/g, '<\\!--');
const i = t.indexOf('__FRAMES__');
const out = path.join(__dirname, '..', 'index.html');
fs.writeFileSync(out, t.slice(0, i) + json + t.slice(i + '__FRAMES__'.length));
console.log('built index.html', (fs.statSync(out).size / 1048576).toFixed(2) + ' MB');
