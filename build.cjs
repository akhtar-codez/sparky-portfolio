const fs=require('node:fs'), assert=require('node:assert/strict'), crypto=require('node:crypto');
const manifest=require('./base.json');
fs.mkdirSync('public',{recursive:true});
for(const {file,sha} of manifest){
 const data=fs.readFileSync(file);
 assert.equal(crypto.createHash('sha1').update(data).digest('hex'),sha,file);
 fs.mkdirSync(require('node:path').dirname('public/'+file),{recursive:true});
 fs.copyFileSync(file,'public/'+file);
}
for(const file of ['buddy.js','buddy.css','prank.js','prank.css','retro.js','retro.css','cabinet.svg']) fs.copyFileSync(file,'public/'+file);
function insert(file,needle,addition){
 const p='public/'+file, s=fs.readFileSync(p,'utf8');
 assert.equal(s.split(needle).length,2,needle);
 fs.writeFileSync(p,s.replace(needle,()=>addition+'\n'+needle));
}
const html=fs.readFileSync('index.html','utf8');
for(const marker of ['id="playground"','id="contact"','class="orbit','resume','src="app.js"']) assert(html.includes(marker),marker);
insert('index.html','</head>','<link rel="stylesheet" href="prank.css">\n<script defer src="prank.js"></script>');
insert('index.html','</head>','<link rel="stylesheet" href="retro.css">\n<script src="retro.js"></script>');
insert('commands.js','...projects.map(',`[document.documentElement.classList.contains('retro')?'Turn off retro mode':'Turn on retro mode','Theme','8-bit pixel arcade retro modern',()=>document.getElementById('retro-mode').click()],
['Do not click me','Playground','pj jokes funny developer excuses sparky',()=>document.getElementById('pj-launch').click()],`);
for(const file of ['app.js','commands.js','buddy.js','prank.js','retro.js'])require('node:child_process').execFileSync(process.execPath,['--check','public/'+file]);
console.log('Portfolio verified',manifest.length);
for(const file of ['index.html','commands.js'])assert(!/shell-launch|developer terminal|terminal\.(js|css)/i.test(fs.readFileSync('public/'+file,'utf8')));
const cssPath='public/retro.css';
const cabinet=fs.readFileSync('cabinet.svg').toString('base64');
fs.writeFileSync(cssPath,fs.readFileSync(cssPath,'utf8').replace('url(cabinet.svg)','url("data:image/svg+xml;base64,'+cabinet+'")'));
assert(html.includes('data-ask'));
insert('index.html','</head>','<link rel="stylesheet" href="buddy.css"><script defer src="buddy.js"></script>');
insert('commands.js','...projects.map(',`[window.sparkyBuddy?.hidden?'Show floating Sparky':'Hide floating Sparky','Preferences','companion mascot restore',()=>window.sparkyBuddy.toggle()],`);
require('node:child_process').execFileSync(process.execPath,['--check','public/commands.js']);
for(const f of ['xp.js','xp.css'])fs.copyFileSync(f,'public/'+f);
insert('index.html','</head>','<link rel="stylesheet" href="xp.css"><script type="module" src="xp.js"></script>');
insert('ash-orbit.html','</head>','<script type="module" src="xp.js"></script>');
insert('commands.js','...projects.map(',`['Achievements','Playground','badges xp progress level',()=>document.getElementById('xp-open').click()],`);
for(const file of ['commands.js','xp.js'])require('node:child_process').execFileSync(process.execPath,['--check','public/'+file]);
require('./posters.cjs');
for(const f of ['studio.js','studio.css','portrait.webp'])fs.copyFileSync(f,'public/'+f);
require('node:child_process').execFileSync(process.execPath,['--check','public/studio.js']);
insert('index.html','</head>','<link rel="stylesheet" href="studio.css"><script type="module" src="studio.js"></script>');
fs.writeFileSync('public/index.html',fs.readFileSync('public/index.html','utf8').replaceAll('mark.svg','akhtar.svg'));
require('./explore.cjs');
require('node:child_process').execFileSync(process.execPath,['--check','public/explore.js']);
require('./music.cjs');
