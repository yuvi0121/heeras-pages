(function(){
// bread-moon.js: a self-contained card for rainbow-sky, idea: Bread (with Moon).
// A round loaf sits low in the sky; the moon phases above it. Tap the loaf to
// tear off a crumb that floats up and joins a moon-shaped dot trail.
// Wire with one tag before </body>: <script src="bread-moon.js"></script>
// All facts from memory and tagged (check). The pictures are my own drawing.
var W=560,H=260;
var sec=document.createElement('section');
sec.className='facts';
sec.style.cssText='max-width:600px;margin:14px auto;text-align:center;';
var h=document.createElement('h2');
h.textContent='A loaf under the moon';
h.style.cssText='font-size:1.05rem;margin:8px 0;';
sec.appendChild(h);

var cv=document.createElement('canvas');
cv.width=W;cv.height=H;
cv.setAttribute('aria-label','A round loaf of bread under a moon that changes phase; tapping the loaf tears off crumbs that float up toward the moon');
cv.style.cssText='width:100%;max-width:560px;height:auto;border-radius:10px;background:#0b1026;touch-action:manipulation;';
sec.appendChild(cv);

var row=document.createElement('div');
row.style.cssText='display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:10px 0;';
sec.appendChild(row);

var msg=document.createElement('p');
msg.style.cssText='min-height:2.6em;color:#ffd98a;margin:6px 8px;';
msg.textContent='Tap the loaf to tear off a crumb.';
sec.appendChild(msg);

var ul=document.createElement('ul');
ul.style.cssText='text-align:left;max-width:520px;margin:6px auto;font-size:.9rem;color:#cfd6ff;';
[
 'The moon goes through its phases in about 29.5 days. (check)',
 'The phases happen because we see more or less of the sunlit half of the moon as it orbits. (check)',
 'Some bakers and farmers say you should plant or bake by the moon, but I do not think there is good evidence for that. (check)',
 'A crumb is just a small piece of the soft inside of bread; it does not really float up. (check)',
 'Dogs should not be fed bread dough, because it can keep rising in the stomach. (check)'
].forEach(function(t){var li=document.createElement('li');li.textContent=t;ul.appendChild(li);});
sec.appendChild(ul);

var all=document.querySelectorAll('.facts');
if(all.length)all[all.length-1].parentNode.insertBefore(sec,all[all.length-1].nextSibling);
else document.body.appendChild(sec);

var g=cv.getContext('2d');
var ac=null;
function audio(){if(!ac){var C=window.AudioContext||window.webkitAudioContext;if(C)ac=new C();}return ac;}
function tone(f,len,type){
 var c=audio();if(!c)return;
 var o=c.createOscillator(),gn=c.createGain();
 o.type=type||'triangle';o.frequency.value=f;
 gn.gain.setValueAtTime(0.0001,c.currentTime);
 gn.gain.exponentialRampToValueAtTime(0.2,c.currentTime+0.02);
 gn.gain.exponentialRampToValueAtTime(0.0001,c.currentTime+len);
 o.connect(gn);gn.connect(c.destination);
 o.start();o.stop(c.currentTime+len+0.05);
}

var phase=0.25; // 0 new, 0.5 full, 1 new again
var phaseNames=['new moon','waxing crescent','first quarter','waxing gibbous','full moon','waning gibbous','last quarter','waning crescent'];
var crumbs=[]; // floating crumbs
var trail=[]; // landed dots near the moon
var bites=0;
var loaf={x:W/2,y:H-62,rx:110,ry:48};
var moon={x:W/2+150,y:64,r:34};
var t=0;

function phaseName(){return phaseNames[Math.floor(phase*8+0.5)%8];}

function mkBtn(label,fn){
 var b=document.createElement('button');
 b.textContent=label;b.onclick=fn;
 b.style.cssText='background:#27306b;color:#fff;border:1px solid #5560b0;border-radius:8px;padding:10px 14px;font-size:1rem;cursor:pointer;';
 row.appendChild(b);return b;
}
mkBtn('Next phase',function(){
 phase=(phase+0.125)%1;
 tone(220+Math.round(phase*8)*40,0.4,'sine');
 msg.textContent='The moon shows as a '+phaseName()+'. (My drawing.)';
});
mkBtn('Whole loaf back',function(){
 bites=0;crumbs=[];trail=[];
 msg.textContent='A whole round loaf again.';
});

function pos(e){
 var r=cv.getBoundingClientRect();
 var p=e.touches?e.touches[0]:e;
 return {x:(p.clientX-r.left)*W/r.width,y:(p.clientY-r.top)*H/r.height};
}
cv.addEventListener('click',function(e){
 var p=pos(e);
 var dx=(p.x-loaf.x)/loaf.rx,dy=(p.y-loaf.y)/loaf.ry;
 if(dx*dx+dy*dy<=1.1){
  bites++;
  var n=2+Math.floor(Math.random()*3);
  for(var i=0;i<n;i++){
   crumbs.push({x:p.x+(Math.random()-0.5)*20,y:p.y-6,vx:(moon.x-p.x)*0.004+(Math.random()-0.5)*0.4,vy:-0.9-Math.random()*0.6,life:0});
  }
  tone(180+Math.random()*80,0.18,'triangle');
  msg.textContent=bites<6?'A crumb floats toward the moon. ('+bites+' torn)':'The loaf is getting small, '+bites+' crumbs torn.';
 }else if(Math.hypot(p.x-moon.x,p.y-moon.y)<moon.r+10){
  phase=(phase+0.125)%1;
  tone(260+Math.round(phase*8)*35,0.35,'sine');
  msg.textContent='You tapped the moon: '+phaseName()+'. (My drawing.)';
 }
});

function drawMoon(){
 // base dark disc, then lit part
 g.save();
 g.shadowColor='#fff3b0';g.shadowBlur=18;
 g.fillStyle='#2a3262';
 g.beginPath();g.arc(moon.x,moon.y,moon.r,0,7);g.fill();
 g.shadowBlur=0;
 g.restore();
 // lit shape: phase 0..1; illumination via an ellipse terminator
 var k=Math.cos(phase*2*Math.PI); // 1 new .. -1 full
 var waxing=phase<0.5;
 g.save();
 g.beginPath();g.arc(moon.x,moon.y,moon.r,0,7);g.clip();
 g.fillStyle='#fff3b0';
 // lit half
 g.beginPath();
 if(waxing)g.rect(moon.x,moon.y-moon.r,moon.r,moon.r*2);
 else g.rect(moon.x-moon.r,moon.y-moon.r,moon.r,moon.r*2);
 g.fill();
 // terminator ellipse: adds or removes light on the other side
 g.beginPath();
 g.ellipse(moon.x,moon.y,Math.abs(k)*moon.r,moon.r,0,0,7);
 g.fillStyle=k>0?'#2a3262':'#fff3b0';
 g.fill();
 g.restore();
}
function drawLoaf(){
 var sc=Math.max(0.4,1-bites*0.03);
 var rx=loaf.rx*sc,ry=loaf.ry*sc;
 // crust
 g.fillStyle='#9b5a24';
 g.beginPath();g.ellipse(loaf.x,loaf.y,rx,ry,0,0,7);g.fill();
 g.fillStyle='#c98a4b';
 g.beginPath();g.ellipse(loaf.x,loaf.y-4,rx*0.92,ry*0.85,0,0,7);g.fill();
 // scoring lines
 g.strokeStyle='#f1d3a0';g.lineWidth=3;g.lineCap='round';
 for(var i=-1;i<=1;i++){
  g.beginPath();
  g.moveTo(loaf.x+i*rx*0.4-10*sc,loaf.y-ry*0.5);
  g.lineTo(loaf.x+i*rx*0.4+10*sc,loaf.y+ry*0.1);
  g.stroke();
 }
}
function draw(){
 t+=0.03;
 g.clearRect(0,0,W,H);
 var gr=g.createLinearGradient(0,0,0,H);
 gr.addColorStop(0,'#070b1e');gr.addColorStop(1,'#222a5c');
 g.fillStyle=gr;g.fillRect(0,0,W,H);
 for(var s=0;s<40;s++){
  var sx=(s*89)%W,sy=(s*41)%(H-60);
  g.fillStyle='rgba(255,255,255,'+(0.2+0.25*Math.sin(t*2+s))+')';
  g.fillRect(sx,sy,2,2);
 }
 drawMoon();
 // landed trail dots
 for(var i=0;i<trail.length;i++){
  g.fillStyle='rgba(255,230,170,'+(0.3+0.5*Math.abs(Math.sin(t*2+i)))+')';
  g.beginPath();g.arc(trail[i].x,trail[i].y,2.2,0,7);g.fill();
 }
 // floating crumbs
 for(i=crumbs.length-1;i>=0;i--){
  var c=crumbs[i];
  c.life++;
  c.x+=c.vx;c.y+=c.vy;c.vy+=0.002;
  g.fillStyle='#f1d3a0';
  g.beginPath();g.arc(c.x,c.y,2.8,0,7);g.fill();
  var d=Math.hypot(c.x-moon.x,c.y-moon.y);
  if(d<moon.r+30||c.life>400||c.y<8){
   var a=Math.random()*6.28;
   trail.push({x:moon.x+Math.cos(a)*(moon.r+16+Math.random()*10),y:moon.y+Math.sin(a)*(moon.r+16+Math.random()*10)});
   if(trail.length>40)trail.shift();
   crumbs.splice(i,1);
  }
 }
 drawLoaf();
 g.fillStyle='#cfd6ff';g.font='11px sans-serif';g.textAlign='center';
 g.fillText('moon: '+phaseName()+'  |  my drawing, not real (check)',W/2,H-6);
 requestAnimationFrame(draw);
}
requestAnimationFrame(draw);
})();
