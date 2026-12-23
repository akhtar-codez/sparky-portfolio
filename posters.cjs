const fs=require('fs');
const ink='#1e1b21',cream='#fffaf0',gold='#ffda57',rose='#ff90bd',mint='#55d4ba',blue='#9faeff';
const path=(d,f='none',s=ink,w=4)=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
const rect=(x,y,w,h,r,f)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"/>`;
const circle=(x,y,r,f)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
const star=(x,y,r)=>`<g transform="translate(${x} ${y}) scale(${r})">${path('M0 -22Q3 -3 20 0Q3 3 0 22Q-3 3 -20 0Q-3 -3 0 -22Z',cream)}</g>`;
const many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
function save(name,color,body,w=600,h=340){
 fs.writeFileSync('public/'+name+'.svg',`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" fill="none" stroke="${ink}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><defs><pattern id="dots" width="11" height="11" patternUnits="userSpaceOnUse"><circle cx="4" cy="4" r="1.5" fill="${ink}" stroke="none" opacity=".3"/></pattern></defs><rect width="100%" height="100%" stroke="none" fill="${color}"/>${body}</svg>`);
}
const windowBox=rect(150,67,318,226,20,ink)+rect(141,57,318,226,20,cream)+path('M142 97H458')+many(3,i=>circle(166+i*23,77,6,[rose,gold,mint][i]))+path('M360 77H431');
save('sentinel',mint,circle(295,174,147,'url(#dots)').replace('circle ','circle style="stroke:none" ')+windowBox+
path('M207 164v-29h32m122 0h32v29m0 49v29h-32m-122 0h-32v-29')+
path('M209 189Q300 88 391 189Q300 290 209 189Z',gold)+circle(300,189,49,cream)+circle(300,189,32,blue)+circle(300,189,19,ink)+circle(309,179,7,cream)+
`<g transform="rotate(11 451 81)">${rect(402,53,98,49,23,ink)+rect(397,48,98,49,23,rose)+circle(421,72,7,ink)+path('M439 72h34')}</g>`+star(98,210,1.2)+star(504,159,.8));
function disk(x,y,color){
 return `<g transform="translate(${x} ${y})">${path('M-63 0V55C-63 87 63 87 63 55V0Z',ink)+path('M-68 -5V50C-68 82 58 82 58 50V-5Z',color)+path('M-68 22C-68 54 58 54 58 22')+circle(33,29,4,ink)+circle(33,56,4,ink)}<ellipse cx="-5" cy="-5" rx="63" ry="22" fill="${cream}"/></g>`;
}
save('storage',blue,path('M91 234 300 120 519 234 301 336Z','url(#dots)','none')+path('M168 219H433M300 96V223', 'none',ink,9)+circle(300,220,16,cream)+circle(300,220,6,ink)+disk(300,66,gold)+disk(164,198,mint)+disk(446,198,rose)+star(154,104,1.2)+star(456,107,.8));
save('rag',rose,path('M104 269Q300 -60 496 269Z','url(#dots)','none')+
`<g transform="rotate(-7 247 134)">${rect(128,70,248,134,26,ink)+rect(120,61,248,134,26,cream)+path('M150 195v29l37 -29',cream)+path('M166 102h146m-146 26h99m-99 26h55','none',ink,9)}</g>`+
`<g transform="rotate(6 372 196)">${rect(255,133,228,134,26,ink)+rect(247,125,228,134,26,gold)+path('M449 259v31l-45 -31',gold)+rect(291,156,140,71,30,ink)+rect(326,177,10,26,5,mint)+rect(385,177,10,26,5,mint)}</g>`+star(429,66,1.25)+star(108,240,.8));
save('kepler',blue,circle(415,170,125,gold)+path('M95 335L335 111 433 205 507 120 680 323Z',rose)+path('M0 257L101 163 221 253 364 188 471 272 600 215V340H0Z',mint)+path('M0 302L148 244 329 283 600 240V340H0Z',ink)+
path('M0 322L188 277 334 310 600 266V340H0Z','url(#dots)',cream,2)+
`<g transform="translate(247 174) rotate(27)">${path('M-27 59Q-36 107 0 152Q36 107 27 59Z',gold)+path('M-41 0Q-95 19 -86 98L-22 52M41 0Q95 19 86 98L22 52',rose)+path('M-38 72Q-81 -48 0 -146Q81 -48 38 72Z',cream)+path('M-37 -85Q-28 -114 0 -146Q29 -112 37 -85Z',rose)+rect(-39,59,78,19,4,ink)+circle(0,-15,33,mint)+circle(0,-15,22,ink)+path('M-10 -19l11 -10','none',cream,6)}</g>`+star(111,82,1.2)+star(524,62,.8)+star(398,92,.7));
save('akhtar', 'none',path('M5 51 25 9Q31 -2 39 9L60 51 44 57 32 28 20 57Z',blue,ink,4)+circle(32,49,7,gold),64,64);
