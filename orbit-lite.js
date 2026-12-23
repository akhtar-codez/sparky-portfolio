// Canvas renderer for browsers without a WebGL 2 context.
// The camera, actors, collision bounds, pickups and hit tests use Ash Orbit's original simulation.
let lite;
function initGraphics(){
  if(scene||lite)return;
  if(view.getContext('webgl2',{antialias:true,alpha:true,powerPreference:'high-performance'})){
    init3d();
    return;
  }
  lite=view.getContext('2d',{alpha:false});
  camera={fov:69};
  view.width=W;view.height=H;
  toast('Lightweight graphics · WebGL 2 unavailable');
}

function renderLite(dt,shot){
  const c=lite,t=S.time+shot,night=S.night;
  const cx=W/2,cy=H/2,angle=S.yaw+(shot ? .17*sin(shot*.6):0);
  const right=cos(angle),forward=sin(angle);
  scopeAim+=((aiming()?1:0)-scopeAim)*min(1,dt*13);
  camera.fov=69-22*scopeAim;
  const scale=cy/Math.tan(camera.fov*PI/360);
  const horizon=cy+Math.tan(S.pitch+(shot ? .1:0))*scale;
  const eye=1.58+S.z+sin(S.step)*min(1,S.speed/5)*.034;
  const sky=c.createLinearGradient(0,horizon-H*.75,0,horizon);
  sky.addColorStop(0,night?'#10112a':'#492b3c');sky.addColorStop(.68,night?'#3a446b':'#db6340');
  sky.addColorStop(1,night?'#65739a':'#ffd197');
  c.fillStyle=sky;c.fillRect(0,0,W,H);
  function poly(fill,...points){
    c.beginPath();c.moveTo(...points[0]);
    for(let i=1;i<points.length;i++)c.lineTo(...points[i]);
    c.closePath();c.fillStyle=fill;c.fill();
  }
  const sun=cx+scale*wrap(.45-angle), altitude=horizon-H*.23;
  if(sun>-H&&sun<W+H){
    const halo=c.createRadialGradient(sun,altitude,.124*H,sun,altitude,.32*H);
    halo.addColorStop(0,night?'#90dfff':'#ffefa6');halo.addColorStop(.15,night?'#428ddbaa':'#ff9f39bd');halo.addColorStop(1,'#ff784500');
    c.fillStyle=halo;c.fillRect(0,0,W,H);
    c.fillStyle=night?'#14162f':'#632e2a';c.beginPath();c.arc(sun,altitude,.124*H,0,TAU);c.fill();
    c.fillStyle='#ffeedb';c.beginPath();c.arc(sun-.037*H,altitude-.028*H,.082*H,3.4,5.7);c.strokeStyle='#f5a57999';c.lineWidth=1;c.stroke();
  }
  for(let j=0;j<3;j++){
    const points=[[0,horizon+4]],step=H*.032,offset=angle*scale;
    for(let i=floor(offset/step)-1;i<=ceil((W+offset)/step)+1;i++){
      const amount=abs(sin(i*.126+j)*cos(i*.29)+.25*sin(i*11.92));
      points.push([i*step-offset,horizon-H*(.02+amount*(.21-.06*j))]);
    }
    points.push([W,horizon+4]);poly((night ? ['#475170','#333955','#24283e']:['#bc6852','#86483e','#5c3531'])[j],...points);
  }
  const floorPaint=c.createLinearGradient(0,horizon,0,horizon+H*.67);
  floorPaint.addColorStop(0,night?'#494860':'#bd7153');
  floorPaint.addColorStop(1,night?'#171728':'#412623');
  c.fillStyle=floorPaint;c.fillRect(0,horizon,W,max(0,H-horizon));
  const shapes=[];
  function relative(x,y){
    x-=S.x;y-=S.y;
    return [x*right-y*forward,x*forward+y*right];
  }
  const project=(x,z,h)=>[cx+x*scale/z,horizon+(eye-h)*scale/z];
  for(let i=-18;i<=18;i++){
    for(let j=-18;j<=18;j++){
      const u=floor(S.x/2)+i,v=floor(S.y/2)+j;
      const [x,z]=relative(2*u+sin(17*v),2*v+cos(u*27));
      if(z<.3)continue;
      const [px,py]=project(x,z,0),size=scale/z;
      if(px<0||px>W||py>H)continue;
      c.fillStyle=(u+v)%2?'#ffbe8b34':'#160e1840';
      c.fillRect(px,py,size*(.15+.12*sin(v*3+u)),max(1,size*.023));
    }
  }
  // Clip wall segments at the near plane before perspective projection.
  for(const [x,y,w,d,height,k] of buildings){
    const [dx,dz]=relative(x,y);
    if(dz< -w-d||dz>140||abs(dx)>max(0,dz)*cx/scale+3*(w+d))continue;
    const edges=[];
    if(S.x<x-w)edges.push([x-w,y-d,x-w,y+d,1]);
    if(S.x>x+w)edges.push([x+w,y-d,x+w,y+d,0]);
    if(S.y<y-d)edges.push([x-w,y-d,x+w,y-d,0]);
    if(S.y>y+d)edges.push([x-w,y+d,x+w,y+d,1]);
    for(const [a,b,e,f,dark] of edges){
      let [x1,z1]=relative(a,b),[x2,z2]=relative(e,f);
      if(max(z1,z2)<.08)continue;
      if(z1<.08){x1+=(x2-x1)*(.08-z1)/(z2-z1);z1=.08}
      if(z2<.08){x2+=(x1-x2)*(.08-z2)/(z1-z2);z2=.08}
      const l=h=>project(x1,z1,h),r=h=>project(x2,z2,h);
      const strip=(color,lo,hi)=>poly(color,l(lo),l(hi),r(hi),r(lo));
      shapes.push([(z1+z2)/2,()=>{
        const paint=['#54373a','#514750','#433a3d','#44444c','#aa7954','#ab482e'][k]||'#483535';
        if(!k){
          const m=project((x1+x2)/2,(z1+z2)/2,height);
          poly(paint,l(0),l(.48*height),m,r(.67*height),r(0));
          poly('#321f2b80',l(0),m,r(.67*height),r(0));
        }else{
          strip(paint,0,height);strip('#24232c',0,.28);strip('#24232c',height*.68,height*.83);
          strip(k===3?'#76eeff':'#ffad5d',height*.74,height*.77);
          strip('#36323b',height-.15,height);
          if(dark)strip('#150a245c',0,height);
        }
      }]);
    }
  }
  function sprite(x,y,draw){
    const [dx,z]=relative(x,y);
    if(z<.15||abs(dx)>z*cx/scale+2||z>115)return;
    shapes.push([z,()=>{
      c.save();c.translate(...project(dx,z,0));c.scale(scale/z,scale/z);draw();c.restore();
    }]);
  }
  function rect(color,x,y,w,h){c.fillStyle=color;c.fillRect(x,y,w,h)}
  for(const [x,y,k,used] of loot){
    if(used)continue;
    sprite(x,y,()=>{
      const color=['#ff8b27','#ff8b27','#ff8b27','#48dbff','#ffe2a9','#55dfff','#78ef9a'][k];
      if(k<4){rect(color+'66',-.06,-18,.12,18);c.translate(0,-.9+sin(t*2)*.1)}
      rect('#292730',-.42,-.62,.84,.62);rect(color,-.38,-.54,.76,.18);rect(color,-.08,-.62,.16,.62);
    });
  }
  for(const [x,y,armed] of traps)if(armed>=0)sprite(x,y,()=>{
    rect('#2c2834',-.44,-.18,.88,.18);rect('#fc3521',-.31,-.26,.62,.14);
  });
  for(const [x,y,hp,k,yaw,cool,hit,phase,patrol,charge] of actors){
    if(hp<=0)continue;
    sprite(x,y,()=>{
      const stride=sin(phase)*.14,m=[1,1,1.32,2.05,1.72][k];
      c.scale(m,m);
      const suit=hit>0?'#ffe6ce':k===3?'#8b2229':k===4?'#25435d':'#282432';
      for(const side of [-1,1]){
        rect('#292331',side*.135-.082,-.78,.17,.78-abs(max(0,side*stride)));
        rect(suit,side*.37-.082,-1.34+side*stride,.17,.58);
        rect('#ad6353',side*.37-.082,-.86+side*stride,.17,.22);
      }
      rect(suit,-.3,-1.4,.6,.78);rect('#5a3942',-.23,-1.34,.46,.36);
      rect('#e55c30',-.19,-1.27,.15,.07);rect('#161625',-.219,-1.86,.438,.51);
      rect(charge?'#fff':'#ff3917',-.22,-1.68,.44,.105);
    });
  }
  shapes.sort((a,b)=>b[0]-a[0]);
  for(const [z,draw] of shapes){c.globalAlpha=clamp(1-(z-40)/150,.48,1);draw()}
  c.globalAlpha=1;
  if(S.weather){
    for(let j=0;j<140;j++){
      rect(S.weather===2?'#83eaff9c':'#ffc98880',(j*127+t*190)%W,(j*79+t*(S.weather===2?630:74))%H,2,S.weather===2?15:2);
    }
  }
  if(!shot){
    c.save();c.translate(cx+(1-scopeAim)*.16*H,H+abs(sin(S.step))*.016*H+S.reload*.12*H);
    c.scale(H/600,H/600);c.rotate(-.16*(1-scopeAim)+gunKick*.12);
    if(gunKick>.5)poly('#ffb343',[-41,-162],[-54,-235],[-13,-199],[13,-239],[16,-155]);
    poly('#11131b',[-49,-166],[14,-166],[90,0],[-57,0]);
    poly(S.gun?'#994432':'#59545a',[-42,-144],[6,-144],[65,0],[-49,0]);
    rect('#1b1b24',-38,-161,43,20);rect(colors[conf.paint],-30,-157,27,6);
    for(let i=0;i<5;i++)rect('#26242a',-31,-126+i*15,48+i*5,6);
    c.restore();
  }
  gunKick=max(0,gunKick-dt*8);
}
