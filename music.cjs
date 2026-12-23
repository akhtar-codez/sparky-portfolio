const fs=require('node:fs');
const file='public/music/index.html';
let page=fs.readFileSync(file,'utf8');
let deck=page.match(/<main>.*?(<svg .*?<\/svg>)/s)[1]
 .replace('<circle cx="246"', '<g class="arm"><circle cx="246"')
 .replace('<rect x="238"', '</g><rect x="238"');
const bars=Array.from({length:16},(_,i)=>'<i style="--i:'+i+';height:'+(20+(i*37)%80)+'%"></i>').join('');
const content=`<main id="music">
<section class="console">
 <div class="scene">
 <span class="hint">Side A</span>${deck}
 <div class="levels" aria-hidden="true">${bars}</div></div>
 ${fs.readFileSync("player.html","utf8")}
</section>
<section class="collection">
 <b class="eyebrow">AKHTAR’S RECORDS</b>
 <h1>Music Corner.</h1>
 <div class="sources"><button id="radio" aria-pressed="true">Vinyl queue</button><button id="discover" aria-pressed="false">Spotify picks</button><button id="vintage" aria-pressed="false">Retro</button></div><div id="queue"><p>Original instrumentals · Play here</p><input type="search" id="find-record" placeholder="Search the queue" aria-label="Search the queue"><div id="records"></div><p id="empty" hidden>No matching tracks.</p></div><div id="discovery" hidden><p id="intro-music">My Spotify Liked Songs · Listen on Spotify</p>
 <div id="shelf" aria-live="polite"></div>
 <div class="choices" hidden><button id="surprise">Surprise me</button><a id="spotify" target="_blank" rel="noopener noreferrer" hidden>Open in Spotify ↗</a></div></div>
</section></main>`;
page=page.replace(/<main>.*?<\/main>/s,()=>content).replace('</head>','<link rel="stylesheet" href="/music.css"><script defer src="/music.js"></script></head>');
fs.writeFileSync(file,page);
for(const f of ['music.css','music.js','night-shift.mp3','assam.mp3','arcade.mp3'])fs.copyFileSync(f,'public/'+f);
require('node:child_process').execFileSync(process.execPath,['--check','public/music.js']);
