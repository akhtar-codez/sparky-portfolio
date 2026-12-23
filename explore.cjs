const fs=require('fs');
const K='#201e20',Y='#ffda56',P='#ff9fce',M='#65dfbc',B='#abbaff',W='#fffaf0';
const path=(d,c='none',w=4)=>`<path d="${d}" fill="${c}" stroke-width="${w}"/>`;
const circ=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const rect=(x,y,w,h,c,r=9)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" rx="${r}"/>`;
const group=(cls,art)=>'<g class="'+cls+'">'+art+'</g>';
const svg=(art,size='0 0 320 240')=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${size}" aria-hidden="true" stroke="${K}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none">${art}</svg>`;
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const star=(x,y)=>`<g transform="translate(${x} ${y})">${path('M0-15Q1-1 13 0Q1 1 0 15Q-1 1-13 0Q-1-1 0-15Z',W,3)}</g>`;
const record=rect(42,38,248,175,K,20)+rect(35,31,248,175,M,20)+
 group('disc',circ(135,119,75,K)+repeat(4,i=>`<circle cx="135" cy="119" r="${41+i*8}" stroke="#5a555d" stroke-width="2"/>`)+path('M83 77L106 100L115 90L99 61Z',W,0)+path('M186 159L164 137L156 148L173 177Z',W,0)+circ(135,119,31,P)+circ(135,119,7,W))+
 circ(246,67,17,Y)+path('M246 67L238 137L198 168','none',10)+path('M188 163l21-18 14 15-21 18Z',W)+rect(238,170,26,15,P,4);
const globe=rect(110,208,98,17,Y)+path('M160 185v22M207 19C336 99 194 283 74 170','none',9)+
 circ(155,108,85,B)+group('land',path('M79 72L110 47L123 50L134 71L150 71L148 88L121 104L128 118L158 128L154 142L139 150L126 178L116 159L114 130L96 111L84 104Z',M,3)+path('M166 34L194 40L214 59L225 86L203 95L193 114L181 99L167 103L159 82L175 68L164 56Z',M,3)+path('M197 145l18-14 11 13-11 16-22-2Z',M,3))+
 group('marker',path('M201 94C192 82 174 65 174 50A27 27 0 0 1 228 50C228 65 210 82 201 94Z',P)+circ(201,50,10,W));
const film=rect(59,83,212,132,K,17)+rect(52,76,212,132,W,17)+rect(52,76,212,32,K,4)+
 group('slate',rect(52,44,212,32,Y,4)+repeat(5,i=>`<path d="M${69+i*41} 46l20 28" stroke-width="13"/>`))+
 path('M139 128L139 188L190 158Z','#ff7676')+circ(239,130,6,'#ff7676');
const pencil=path('M86 180L95 133L210 18Q221 7 233 19L247 33Q256 43 244 55L130 170Z',Y)+path('M86 180L95 133L130 170Z',W)+path('M86 180L90 159L106 175Z',K)+path('M189 39l35 35 21-20Q256 43 247 33L233 19Q221 7 210 18Z',P)+path('M179 49l35 35M112 151l83-83');
const draw=rect(61,52,192,166,K)+rect(54,45,192,166,W)+repeat(7,i=>path('M'+(72+i*25)+' 34v22','none',7))+path('M86 181Q105 199 144 183T213 185')+group('pen',pencil);
const cloud=path('M117 194C62 190 63 120 112 118C122 61 209 56 221 122C277 119 281 193 231 194Z',W);
const weather=group('sun',circ(125,102,56,Y)+repeat(12,i=>`<path d="M125 34v-15" transform="rotate(${i*30} 125 102)" stroke-width="7"/>`))+group('cloud',cloud+path('M147 145v8m47-8v8M160 166q10 11 22 0','none',6));
const pages=[
 ['music','Music Corner','My favourite tracks',P,record,'Headphones on','On repeat. Just like my debugging loop.','Spin the record','Stop spinning','Playlist coming soon'],
 ['globe','Visitor Globe','Where visitors come from',M,globe,'Detective Sparky','Clue found! Akhtar is from Nagaon, Assam.','Find Assam','Back to Earth','Visitor map coming soon'],
 ['youtube','Beyond the Code','My YouTube work','#ffb490',film,'Behind the camera','Take 42. This time I pressed record.','Call action','Cut!','Channel showcase coming soon'],
 ['draw','Doodle Wall','Draw something for me',B,draw,'Sketching away','I drew you from memory. You’re a star.','Sketch a star','Erase the star','Community canvas coming soon'],
 ['environment','Environment','Change the atmosphere',Y,weather,'Weather watch','100% chance of cloud computing.','Preview dusk','Preview daylight','Site-wide controls coming soon']
];
function pet(id){
 const face=circ(64,68,41,Y)+path('M41 50l12-3m22 0 12 3')+
 group('blink',[49,79].map(x=>circ(x,65,10,W)+circ(x,65,6,K)+`<circle cx="${x-2}" cy="62" r="2.5" fill="white" stroke="none"/>`).join(''))+
 path('M57 81q7 9 14 0')+path('M35 78h6m46 0h6','none',5).replace('<path','<path stroke="#f58964"');
 const feet=rect(33,100,24,13,K)+rect(70,100,24,13,K);
 const gear={
 music:path('M20 67C11 2 117 2 108 67','none',9)+rect(11,55,19,33,B)+rect(98,55,19,33,B)+group('float',path('M112 30V10l13 4')+circ(107,30,5,P)),
 globe:path('M28 40L40 19L57 20L75 12L95 39L113 44H18Z','#d1a874')+group('lens',path('M96 78l20 26','none',11)+circ(81,63,22,'#9fe7ff66')+path('M68 57q3-7 10-7','none',4).replace('<path','<path stroke="white"')+circ(107,92,7,Y)),
 youtube:group('camera',path('M105 70l20-11v38L105 86Z',K)+rect(57,60,53,36,B)+circ(72,51,10,W)+circ(96,49,12,W)+circ(83,98,8,Y)+group('light',circ(70,73,5,'#ff5454'))),
 draw:path('M6 109H103L119 122H21Z',W)+path('M55 116q15-10 26 0')+group('tip',path('M78 115l4-19 31-39 12 10-32 40Z',P)+circ(96,93,9,Y)),
 environment:group('rain',path('M10 50l-4 10m116-10-4 10M15 73l-4 10m108-7-4 10'))+path('M102 33v62q0 14-11 8')+path('M7 39Q19 7 64 7Q110 7 122 39Q105 27 91 39Q66 27 42 39Q26 28 7 39Z',M)+path('M42 39Q43 22 64 7Q85 21 91 39')+circ(102,86,8,Y)
 };
 return svg(feet+group('head',face+gear[id]),'0 0 132 130');
}
const links=pages.map(([id,name])=>`<a href="/${id}" data-trip="${id}">${name} <span>↗</span></a>`).join('');
const cards=pages.map(([id,name,desc,color,art])=>`<a href="/${id}" data-trip="${id}" style="--tile:${color}"><div>${svg(art+star(27,34)+star(292,180))}</div><strong>${name}</strong><small>${desc}</small><b aria-hidden="true">↗</b></a>`).join('');
const head='<link rel="stylesheet" href="/explore.css"><script defer src="/explore.js"></script>';
const home='public/index.html';
let html=fs.readFileSync(home,'utf8');
const before=/<section\b[^>]*\bid="about"/;
if(!before.test(html))throw Error('about section missing');
html=html.replace(before,m=>`<section class="block wrap" id="explore"><h2>A little more about me<span>.</span></h2><div class="trips">${cards}</div></section><template id="trip-menu"><div class="trip-dropdown"><button type="button" aria-expanded="false" aria-controls="trip-links">Explore ▾</button><div id="trip-links" hidden>${links}</div></div></template>`+m);
fs.writeFileSync(home,html.replace('</head>',head+'</head>'));
for(const [id,name,desc,color,art,action,line,on,off,soon] of pages){
 fs.mkdirSync('public/'+id,{recursive:true});
 fs.writeFileSync('public/'+id+'/index.html',`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${name} · Akhtar</title><meta name="theme-color" content="#faf7f2"><link rel="icon" href="/akhtar.svg"><link rel="stylesheet" href="/style.css"><script src="/theme.js"></script>${head}</head>
 <body class="room" data-room="${id}" style="--tile:${color}"><header><a href="/" class="sign"><img src="/akhtar.svg" width="40" height="40" alt="">Akhtar.</a><button id="theme-toggle" aria-label="Toggle theme"></button><a href="/#explore" class="return">← Back to home</a></header>
 <main><div class="scene"><span class="hint">Preview</span>${svg(art+star(26,53)+star(287,156))}</div>
 <h1>${name}</h1><p>${soon}</p><button id="try-it" data-on="${on}" data-off="${off}" aria-pressed="false">${on}</button></main>
 <aside class="little"><output hidden>${line}</output><button aria-label="Play with Sparky · ${action}" title="${action}">${pet(id)}</button></aside></body></html>`);
}
for(const file of ['explore.js','explore.css'])fs.copyFileSync(file,'public/'+file);
