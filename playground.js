'use strict';
(()=>{
  function read(key){
    try{return JSON.parse(localStorage.getItem('playground.'+key))}catch{return null}
  }
  function save(key,value){
    try{localStorage.setItem('playground.'+key,JSON.stringify(value));return true}
    catch{return false}
  }
  const pad=$('#reaction'), bestLabel=$('#personal-best'), reset=$('#reset-best');
  let best=read('best'), timer, start;
  if(!Number.isSafeInteger(best)||best<1)best=null;
  function showBest(){
    bestLabel.textContent=best?'Best on this device · '+best+' ms':'No rounds yet';
    reset.hidden=best===null;
  }
  function state(name,title,hint){
    pad.dataset.state=name;
    pad.querySelector('strong').textContent=title;
    pad.querySelector('span').textContent=hint;
  }
  function react(){
    clearTimeout(timer);
    switch(pad.dataset.state){
      case 'wait':
        state('early','Too soon!','Tap to try again');
        break;
      case 'ready':{
        const result=Math.max(1,Math.round(performance.now()-start));
        const record=!best||result<best;
        if(record){best=result;save('best',best);showBest()}
        state('score',result+' ms',(record?'New personal best! ':'')+'Tap to replay');
        break;
      }
      default:
        state('wait','Wait for green…','Hold still');
        timer=setTimeout(()=>{
          state('ready','Tap now!','Go!');
          start=performance.now();
        },1500+Math.random()*2900);
    }
  }
  // Measure the press rather than waiting for pointer release.
  pad.addEventListener('pointerdown',e=>{if(e.button===0&&e.isPrimary)react()});
  pad.addEventListener('click',e=>{if(!e.detail)react()});
  pad.addEventListener('keydown',e=>{
    if(['Space','Enter'].includes(e.code)){
      e.preventDefault();
      if(!e.repeat)react();
    }
  });
  function cancelRound(){
    if(['wait','ready'].includes(pad.dataset.state)){
      clearTimeout(timer);
      state('idle','Start a round','Click, tap or press Space');
    }
  }
  window.addEventListener('blur',cancelRound);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)cancelRound()});
  new IntersectionObserver(entries=>{if(!entries[0].isIntersecting)cancelRound()}).observe(pad);
  reset.onclick=()=>{cancelRound();best=null;save('best',null);showBest()};
  showBest();

  const paper=$('#drawing'),face=$('#custom-face'),status=$('#paint-status');
  const side=12, count=side*side;
  const inks=['#11131a','#345bff','#12cd93','#ff6746','#ffcb36','#ffffff'];
  const names=['Eraser','Blue','Green','Orange','Yellow','White'];
  const original=['000000000000','000000000000','000100001000','000100001000','000100001000','000000000000','010000000010','001000000100','000111111000','000000000000','000000000000','000000000000'].join('').split('').map(Number);
  const valid=v=>Array.isArray(v)&&v.length===count&&v.every(n=>Number.isInteger(n)&&n>=0&&n<inks.length);
  let pixels=read('drawing'), brush=1, pointer=null, cursor=0, keyboard=false, last=-1;
  const history=[];
  if(!valid(pixels))pixels=original.slice();
  function render(canvas,values,grid=false){
    const ctx=canvas.getContext('2d'),size=canvas.width/side;
    ctx.fillStyle='#292e3b';ctx.fillRect(0,0,canvas.width,canvas.height);
    values.forEach((n,i)=>{
      ctx.fillStyle=inks[n];
      ctx.fillRect(i%side*size,Math.floor(i/side)*size,size-(grid?2:0),size-(grid?2:0));
    });
    if(grid&&keyboard){
      ctx.strokeStyle='white';ctx.lineWidth=4;
      ctx.strokeRect(cursor%side*size+2,Math.floor(cursor/side)*size+2,size-6,size-6);
    }
  }
  const refresh=()=>render(paper,pixels,true);
  const output=document.createElement('canvas');
  output.width=output.height=960;
  let exportVersion=0;
  function exportDrawing(){
    render(output,pixels);
    const version=++exportVersion;
    const download=$('#download');
    output.toBlob(blob=>{
      if(!blob||version!==exportVersion)return;
      const previous=download.href;
      download.href=URL.createObjectURL(blob);
      if(previous.startsWith('blob:'))setTimeout(()=>URL.revokeObjectURL(previous),30000);
    },'image/png');
  }
  exportDrawing();
  const installed=read('installed');
  if(valid(installed)){render(face,installed);face.hidden=false}
  function choose(n){
    brush=n;
    $$('#swatches button').forEach(b=>b.setAttribute('aria-pressed',Number(b.value)===n));
  }
  for(const n of [1,2,3,4,5,0]){
    const b=document.createElement('button');
    b.value=n;b.title=names[n];b.setAttribute('aria-label',names[n]);
    b.style.setProperty('--ink-color',inks[n]);
    b.onclick=()=>choose(n);
    $('#swatches').append(b);
  }
  choose(1);refresh();
  function remember(){
    if(history.length>=40)history.shift();
    history.push(pixels.slice());
    $('#undo').disabled=false;
  }
  function commit(){
    exportDrawing();
    status.textContent=save('drawing',pixels)?'Your drawing stays on this device.':'Storage unavailable. Save a PNG to keep it.';
    refresh();
  }
  function paint(e){
    const r=paper.getBoundingClientRect();
    const x=Math.floor((e.clientX-r.left)/r.width*side);
    const y=Math.floor((e.clientY-r.top)/r.height*side);
    if(x<0||x>=side||y<0||y>=side){last=-1;return}
    const i=y*side+x;
    if(last===i)return;
    if(last<0)last=i;
    const x0=last%side,y0=Math.floor(last/side);
    const steps=Math.max(1,Math.abs(x-x0),Math.abs(y-y0));
    for(let k=1;k<=steps;k++){
      pixels[Math.round(y0+(y-y0)*k/steps)*side+Math.round(x0+(x-x0)*k/steps)]=brush;
    }
    cursor=last=i;refresh();
  }
  paper.onpointerdown=e=>{
    if(!e.isPrimary||e.button!==0||pointer!==null)return;
    pointer=e.pointerId;paper.setPointerCapture(pointer);keyboard=false;
    remember();paint(e);
  };
  paper.onpointermove=e=>{if(pointer===e.pointerId)paint(e)};
  paper.onlostpointercapture=e=>{if(e.pointerId===pointer){pointer=null;last=-1;commit()}};
  paper.onfocus=()=>{keyboard=pointer===null;refresh()};
  paper.onblur=()=>{keyboard=false;refresh()};
  paper.onkeydown=e=>{
    const moves={ArrowLeft:-1,ArrowRight:1,ArrowUp:-side,ArrowDown:side};
    if(!Object.hasOwn(moves,e.code)&&!['Enter','Space'].includes(e.code))return;
    e.preventDefault();keyboard=true;
    if(moves[e.code])cursor=(cursor+count+moves[e.code])%count;
    else{remember();pixels[cursor]=brush;commit()}
    refresh();
  };
  $('#undo').onclick=()=>{
    if(!history.length)return;
    pixels=history.pop();$('#undo').disabled=!history.length;commit();
  };
  $('#clear').onclick=()=>{remember();pixels.fill(0);commit()};
  $('#original').onclick=()=>{
    remember();pixels=original.slice();face.hidden=true;
    save('installed',null);commit();status.textContent='Sparky’s original face is back.';
  };
  $('#apply').onclick=()=>{
    if(!pixels.some(Boolean)){status.textContent='Draw a few pixels first.';return}
    render(face,pixels);face.hidden=false;save('installed',pixels);
    location.hash='home';$('.computer').focus({preventScroll:true});
    window.scrollTo({top:0});
  };
})();
