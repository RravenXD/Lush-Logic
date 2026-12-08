document.getElementById('yr').textContent = new Date().getFullYear();

/* Shooting-star clusters (header only, fills the whole header) */
const cv=document.getElementById('stars'),ctx=cv.getContext('2d');
let stars=[];
function size(){cv.width=cv.parentElement.offsetWidth;cv.height=cv.parentElement.offsetHeight}
size();addEventListener('resize',size);
if(window.ResizeObserver) new ResizeObserver(size).observe(cv.parentElement);
function cluster(){
  const x=Math.random()*cv.width, y=Math.random()*cv.height, n=4+Math.floor(Math.random()*4);
  for(let i=0;i<n;i++) stars.push({x:x+Math.random()*80,y:y+Math.random()*60,vx:5+Math.random()*4,vy:2.5+Math.random()*2.5,life:1,delay:i*7});
}
setInterval(cluster,600);cluster();cluster();cluster();
(function draw(){
  ctx.clearRect(0,0,cv.width,cv.height);
  stars=stars.filter(s=>s.life>0);
  for(const s of stars){
    if(s.delay-->0) continue;
    s.x+=s.vx;s.y+=s.vy;s.life-=0.012;
    const g=ctx.createLinearGradient(s.x,s.y,s.x-s.vx*9,s.y-s.vy*9);
    g.addColorStop(0,'rgba(255,255,255,'+s.life+')');g.addColorStop(1,'rgba(255,255,255,0)');
    ctx.strokeStyle=g;ctx.lineWidth=2.5;ctx.lineCap='round';
    ctx.beginPath();ctx.moveTo(s.x,s.y);ctx.lineTo(s.x-s.vx*9,s.y-s.vy*9);ctx.stroke();
    ctx.fillStyle='rgba(255,255,255,'+s.life+')';ctx.beginPath();ctx.arc(s.x,s.y,2.5,0,7);ctx.fill();
  }
  requestAnimationFrame(draw);
})();

/* Poppable bubbles floating over the whole screen */
const layer=document.createElement('div');layer.id='bubbleLayer';document.body.appendChild(layer);
function makeBubble(){
  if(layer.querySelectorAll('.bubble').length>30) return;
  const b=document.createElement('div'),d=34+Math.random()*50;
  b.className='bubble';
  b.style.cssText='width:'+d+'px;height:'+d+'px;left:'+Math.random()*(innerWidth-d)+'px;animation-duration:'+(8+Math.random()*7)+'s';
  b.addEventListener('animationend',()=>b.remove());
  b.addEventListener('pointerdown',e=>{
    for(let i=0;i<6;i++){
      const p=document.createElement('span');p.className='pop';p.textContent=['✨','💖','🫧'][i%3];
      p.style.left=e.clientX+'px';p.style.top=e.clientY+'px';
      p.style.setProperty('--x',(Math.random()*80-40)+'px');p.style.setProperty('--y',(Math.random()*80-40)+'px');
      layer.appendChild(p);setTimeout(()=>p.remove(),600);
    }
    b.remove();
  });
  layer.appendChild(b);
}
setInterval(makeBubble,500);
for(let i=0;i<8;i++) setTimeout(makeBubble,i*250);
