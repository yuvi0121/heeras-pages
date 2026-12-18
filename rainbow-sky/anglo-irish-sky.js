(function(){
// anglo-irish-sky.js: a small card for rainbow-sky about the Anglo-Irish.
// Self-contained. Wire with one tag before </body>: <script src="anglo-irish-sky.js"></script>
// All history lines are from memory and tagged (check). The star-houses are made up, a small story, not a map.
var W=560,H=300;
var sec=document.createElement('section');
sec.className='facts';
sec.style.cssText='max-width:600px;margin:14px auto;text-align:center;';
var h=document.createElement('h2');
h.textContent='Anglo-Irish: seven lit windows of a big house';
h.style.cssText='font-size:1.05rem;margin:8px 0;';
sec.appendChild(h);

var cv=document.createElement('canvas');
cv.width=W;cv.height=H;
cv.setAttribute('aria-label','A big country house at dusk with seven rainbow-coloured lit windows and green hills behind');
cv.style.cssText='width:100%;max-width:560px;height:auto;border-radius:10px;background:#0b1026;touch-action:manipulation;';
sec.appendChild(cv);

var row=document.createElement('div');
row.style.cssText='display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:10px 0;';
sec.appendChild(row);

var msg=document.createElement('p');
msg.style.cssText='min-height:3.2em;color:#ffd98a;margin:6px 8px;';
msg.textContent='Tap a window to light it and hear it.';
sec.appendChild(msg);

var ul=document.createElement('ul');
ul.style.cssText='text-align:left;max-width:520px;margin:6px auto;font-size:.9rem;color:#cfd6ff;';
[
 'The Anglo-Irish are usually described as the Protestant landowning class in Ireland, many descended from English settlers. (check)',
 'The term is often tied to the 1600s to the early 1900s, but where one era ends and another begins is argued over. (check)',
 'Many lived in large country houses; a lot of those houses were later sold, left empty or burned. (check)',
 'Writers such as Yeats, Swift and Wilde are sometimes called Anglo-Irish, though some people dislike the label. (check)',
 'The label itself is disputed: some people use it, some find it unfair or too simple. (check)',
 'My seven windows and their lines are a made-up story to tap on, NOT real people or a study. (check)'
].forEach(function(t){var li=document.createElement('li');li.textContent=t;ul.appendChild(li);});
sec.appendChild(ul);

var all=document.querySelectorAll('.facts');
if(all.length)all[all.length-1].parentNode.insertBefore(sec,all[all.length-1].nextSibling);
else document.body.appendChild(sec);

var g=cv.getContext('2d');
var ac=null;
function audio(){if(!ac){var C=window.AudioContext||window.webkitAudioContext;if(C)ac=new C();}return ac;}
function tone(f,len){
 var c=audio();if(!c)return;
 var o=c.createOscillator(),gn=c.createGain();
 o.type='triangle';o.frequency.value=f;
 gn.gain.setValueAtTime(0.0001,c.currentTime);
 gn.gain.exponentialRampToValueAtTime(0.22,c.currentTime+0.02);
 gn.gain.exponentialRampToValueAtTime(0.0001,c.currentTime+len);
 o.connect(gn);gn.connect(c.destination);
 o.start();o.stop(c.currentTime+len+0.05);
}

var cols=['#ff3b3b','#ff9a2e','#ffe14a','#46d36b','#3ba7ff','#5b5bff','#b061ff'];
var freqs=[261.63,293.66,329.63,349.23,392.0,440.0,493.88];
var lines=[
 'Red window: a long dining table, set for twelve, with only four chairs used. (made up)',
 'Orange window: a library where the best books are damp at the bottom shelf. (made up)',
 'Yellow window: a rent book with the same name written on every page for years. (made up)',
 'Green window: a hill that is part of the view but not part of the family story. (made up)',
 'Blue window: a letter written in two accents, one crossed out. (made up)',
 'Indigo window: a roof that needs mending, and a bucket under the drip. (made up)',
 'Violet window: a dog asleep on the stairs who belongs to nobody and everybody. (made up)'
];

// windows laid out in two floors of the house
var wins=[];
var hx=140,hy=100,hw=280,hh=150;
for(var i=0;i<7;i++){
 var floor=i<4?0:1;
 var idx=floor===0?i:i-4;
 var n=floor===0?4:3;
 var gap=hw/(n+1);
 wins.push({x:hx+gap*(idx+1)-14,y:hy+22+floor*62,w:28,h:34,c:cols[i],f:freqs[i],lit:false,t:0});
}

function draw(){
 g.clearRect(0,0,W,H);
 // sky stars
 g.fillStyle='#fff';
 for(var s=0;s<30;s++){
  var sx=(s*97)%W,sy=(s*53)%110;
  g.globalAlpha=0.4+0.4*Math.sin(s+Date.now()/900);
  g.fillRect(sx,sy,2,2);
 }
 g.globalAlpha=1;
 // hills
 g.fillStyle='#10351f';
 g.beginPath();g.moveTo(0,H);g.lineTo(0,215);
 g.quadraticCurveTo(100,170,210,205);
 g.quadraticCurveTo(330,160,440,200);
 g.quadraticCurveTo(510,185,W,205);
 g.lineTo(W,H);g.closePath();g.fill();
 g.fillStyle='#0c2a19';
 g.fillRect(0,250,W,50);
 // house body
 g.fillStyle='#2a2f4a';
 g.fillRect(hx,hy,hw,hh);
 // roof
 g.fillStyle='#1b1f36';
 g.beginPath();g.moveTo(hx-14,hy);g.lineTo(hx+hw/2,hy-46);g.lineTo(hx+hw+14,hy);g.closePath();g.fill();
 // door
 g.fillStyle='#14172a';
 g.fillRect(hx+hw/2-16,hy+hh-52,32,52);
 g.beginPath();g.arc(hx+hw/2,hy+hh-52,16,Math.PI,0);g.fill();
 // windows
 wins.forEach(function(w){
  var glow=w.lit?Math.max(0,w.t):0;
  if(w.lit){
   g.shadowColor=w.c;g.shadowBlur=18;
   g.fillStyle=w.c;
  } else {
   g.shadowBlur=0;
   g.fillStyle='#161a30';
  }
  g.fillRect(w.x,w.y,w.w,w.h);
  g.shadowBlur=0;
  g.strokeStyle='#0b0e1d';g.lineWidth=2;
  g.strokeRect(w.x,w.y,w.w,w.h);
  g.beginPath();g.moveTo(w.x+w.w/2,w.y);g.lineTo(w.x+w.w/2,w.y+w.h);
  g.moveTo(w.x,w.y+w.h/2);g.lineTo(w.x+w.w,w.y+w.h/2);g.stroke();
  if(w.lit&&w.t>0)w.t-=0.004;
 });
}
function loop(){draw();requestAnimationFrame(loop);}
loop();

function pos(e){
 var r=cv.getBoundingClientRect();
 var p=e.touches?e.touches[0]:e;
 return {x:(p.clientX-r.left)*W/r.width,y:(p.clientY-r.top)*H/r.height};
}
cv.addEventListener('click',function(e){
 var p=pos(e);
 var best=-1,bd=1e9;
 wins.forEach(function(w,i){
  var dx=p.x-(w.x+w.w/2),dy=p.y-(w.y+w.h/2);
  var d=Math.sqrt(dx*dx+dy*dy);
  if(d<bd){bd=d;best=i;}
 });
 if(best>=0&&bd<32){
  var w=wins[best];
  w.lit=true;w.t=1;
  tone(w.f,0.7);
  msg.textContent=lines[best];
 }
});

function mkBtn(label,fn){
 var b=document.createElement('button');
 b.textContent=label;b.onclick=fn;
 b.style.cssText='background:#27306b;color:#fff;border:1px solid #5560b0;border-radius:8px;padding:10px 14px;font-size:1rem;cursor:pointer;';
 row.appendChild(b);return b;
}
var playing=false;
mkBtn('Light the house',function(){
 if(playing)return;playing=true;
 wins.forEach(function(w){w.lit=false;w.t=0;});
 var i=0;
 (function step(){
  if(!playing)return;
  if(i<wins.length){
   wins[i].lit=true;wins[i].t=1;
   tone(wins[i].f,0.5);
   msg.textContent=lines[i];
   i++;setTimeout(step,700);
  } else {
   playing=false;
   msg.textContent='Every window is lit. (A made-up story, not real people.)';
  }
 })();
});
mkBtn('Lights out',function(){
 playing=false;
 wins.forEach(function(w){w.lit=false;w.t=0;});
 msg.textContent='Lights out. The house goes quiet.';
});
})();
