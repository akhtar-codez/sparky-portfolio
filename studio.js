document.addEventListener('DOMContentLoaded',()=>{
const instructions=document.querySelector('.studio p');
if(instructions)instructions.textContent='Draw a new face for Sparky, then show it at the top of the page.';
const art=document.querySelector('.art');
const label=document.createElement('div');
label.className='portrait';
label.innerHTML=`<div class="shield"><div></div><img src="portrait.webp" width="1200" height="1599" fetchpriority="high" alt="Illustrated portrait of Akhtar Hussain Shah"></div>
<svg class="code-pin" viewBox="0 0 104 98" aria-hidden="true"><path d="M18 6H86Q98 6 98 18V68Q98 80 86 80H78V93L56 80H18Q6 80 6 68V18Q6 6 18 6Z" fill="#57d4bb"/><path d="M33 29 19 43 33 57M70 29 84 43 70 57M59 23 44 63" stroke-width="6"/></svg>
<div class="pointer-tag"><svg viewBox="0 0 38 38" aria-hidden="true"><path d="M3 34 12 4 18 18 33 22Z" fill="#aabaff"/></svg>Akhtar</div></div>`;
art.prepend(label);
const role=document.querySelector('.intro h2');
role.innerHTML='Backend <br class="studio-break">Developer <br class="studio-break">&amp; AI Engineer';
const status=document.querySelector('.status');
const place=document.createComment('availability');
status.before(place);
const toggle=()=>{
 const face=art.querySelector(".mood-screen");if(face)face.setAttribute("viewBox",document.documentElement.classList.contains("retro")?"0 0 1402 1122":"388 151 380 380");
 if(document.documentElement.classList.contains('retro'))place.after(status);
 else label.append(status);
};
toggle();
new MutationObserver(toggle).observe(document.documentElement,{attributes:true,attributeFilter:['class']});
});
