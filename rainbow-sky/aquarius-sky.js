(function(){
// aquarius-sky.js: a small Aquarius (water bearer) star group card for rainbow-sky.
// Self-contained. Wire with one tag before </body>: <script src="aquarius-sky.js"></script>
// Star positions are my own simple drawing, NOT a real star map. (check)
var W=560,H=300;
var sec=document.createElement('section');
sec.className='facts';
sec.style.cssText='max-width:600px;margin:14px auto;text-align:center;';
var h=document.createElement('h2');
h.textContent='Aquarius, the water bearer';
h.style.cssText='font-size:1.05rem;margin:8px 0;';
sec.appendChild(h);

var cv=document.createElement('canvas');
cv.width=W;cv.height=H;
cv.setAttribute('aria-label','A night sky with a loose group of stars drawn as a water jar pouring a stream of water');
cv.style.cssText='width:100%;max-width:560px;height:auto;border-radius:10px;background:#0b1026;touch-action:manipulation;';
sec.appendChild(cv);

var row=document.createElement('div');
row.style.cssText='display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:10px 0;';
sec.appendChild(row);

var msg=document.createElement('p');
msg.style.cssText='min-height:2.6em;color:#ffd98a;margin:6px 8px;';
msg.textContent='Tap a star to light it and hear it.';
sec.appendChild(msg);

var ul=document.createElement('ul');
ul.style.cssText='text-align:left;max-width:520px;margin:6px auto;font-size:.9rem;color:#cfd6ff;';
[
 'Aquarius is a zodiac sign, the one people call the water bearer, but it is the sign and the constellation that are different things. (check)',
 'In the sky it is a faint constellation, hard to spot without a dark place. (check)',
 'The usual dates for the sign are about late January to mid February. (check)',
 'My star pattern here is a simple jar and a stream, drawn by me, not an accurate map. (check)',
 'Astrology is not a science, and star signs do not predict anything. (check)'
].forEach(function(t){var li=document.createElement('li');li.textContent=t;ul.appendChild(li);});
sec.appendChild(ul);

var anchor=document.querySelector('.facts');
var all=document.querySelectorAll('.facts');
if(all.length)all[all.length-1].parentNode.insertBefore(sec,all[all.length-1].nextSibling);
else document.body.appendChild(sec);

var g=cv.getContext('2d');
var ac=null;
function audio(){if(!ac){var C=window.AudioContext||window.webkitAudioContext;if(C)ac=new C();}return ac;}
function tone(f,len){
 var c=audio();if(!c)return;
 var o=c.createOscillator(),gn=c.createGain();
 o.type='sine';o.frequency.value=f;
 gn.gain.setValueAtTime(0.0001,c.currentTime);
 gn.gain.exponentialRampToValueAtTime(0.22,c.currentTime+0.02);
 gn.gain.exponentialRampToValueAtTime(0.0001,c.currentTime+len);
 o.connect(gn);gn.connect(c.destination);
 o.start();o.stop(c.currentTime+len+0.05);
}

// jar stars (a rough jar shape) then a stream of stars flowing down-right
var jar=[
 {x:170,y:70,n:'jar rim L'},{x:250,y:60,n:'jar rim R'},
 {x:260,y:120,n:'jar shoulder'},{x:215,y:150,n:'jar belly'},
 {x:165,y:120,n:'jar side'}
];
var stream=[
 {x:290,y:170,n:'drop 1'},{x:340,y:200,n:'drop 2'},
 {x:385,y:225,n:'drop 3'},{x:440,y:240,n:'drop 4'},{x:495,y:262,n:'drop 5'}
];
var stars=jar.concat(stream);
// a calm scale for the stars, low to high
var freqs=[261.63,293.66,329.63,392.0,440.0,392.0,329.63,293.66,261.63,220.0];
var lit=stars.map(function(){return false;});
var t=0;

function mkBtn(label,fn){
 var b=document.createElement('button');
 b.textContent=label;b.onclick=fn;
 b.style.cssText='background:#27306b;color:#fff;border:1px solid #5560b0;border-radius:8px;padding:10px 14px;font-size:1rem;cursor:pointer;';
 row.appendChild(b);return b;
}
var pouring=false;
mkBtn('Pour the water',function(){
 if(pouring)return;pouring=true;
 lit=stars.map(function(){return false;});
 var i=0;
 (function step(){
  if(!pouring)return;
  if(i<stars.length){lit[i]=true;tone(freqs[i],0.5);msg.textContent='Pouring... '+stars[i].n;i++;setTimeout(step,340);}
  else{pouring=false;msg.textContent='The whole jar has poured. (My pattern, not a real map.)';}
 })();
});
mkBtn('Lights out',function(){
 pouring=false;
 lit=stars.map(function(){return false;});
 msg.textContent='Lights out.';
});

function pos(e){
 var r=cv.getBoundingClientRect();
 var p=e.touches?e.touches[0]:e;
 return {x:(p.clientX-r.left)*W/r.width,y:(p.clientY-r.top)*H/r.height};
}
cv.addEventListener('click',function(e){
 var p=pos(e);
 for(var i=0;i<stars.length;i++){
  if(Math.hypot(p.x-stars[i].x,p.y-stars[i].y)<22){
   if(lit[i]){lit[i]=false;msg.textContent=stars[i].n+' dimmed.';}
   else{lit[i]=true;tone(freqs[i],0.5);msg.textContent=stars[i].n+' lit.';}
   return;
  }
 }
});

function line(a,b,col){
 g.strokeStyle=col;g.lineWidth=2;
 g.beginPath();g.moveTo(a.x,a.y);g.lineTo(b.x,b.y);g.stroke();
}
function draw(){
 t+=0.03;
 g.clearRect(0,0,W,H);
 var gr=g.createLinearGradient(0,0,0,H);
 gr.addColorStop(0,'#070b1e');gr.addColorStop(1,'#1b2250');
 g.fillStyle=gr;g.fillRect(0,0,W,H);
 for(var s=0;s<45;s++){
  var sx=(s*83)%W,sy=(s*47)%H;
  g.fillStyle='rgba(255,255,255,'+(0.2+0.25*Math.sin(t*2+s))+')';
  g.fillRect(sx,sy,2,2);
 }
 // jar outline (closed loop)
 var n=jar.length;
 for(var i=0;i<n;i++){
  var a=jar[i],b=jar[(i+1)%n];
  if(lit[i]&&lit[(i+1)%n])line(a,b,'#5fd0ff');
  else{g.strokeStyle='rgba(120,140,220,0.25)';g.lineWidth=1;g.beginPath();g.moveTo(a.x,a.y);g.lineTo(b.x,b.y);g.stroke();}
 }
 // stream: from jar belly down the drops
 var chain=[jar[3]].concat(stream);
 for(i=0;i<chain.length-1;i++){
  var ia=stars.indexOf(chain[i]),ib=stars.indexOf(chain[i+1]);
  if(lit[ia]&&lit[ib])line(chain[i],chain[i+1],'#4da6ff');
  else{g.strokeStyle='rgba(120,140,220,0.25)';g.lineWidth=1;g.beginPath();g.moveTo(chain[i].x,chain[i].y);g.lineTo(chain[i+1].x,chain[i+1].y);g.stroke();}
 }
 // little falling drips along the stream when anything is lit
 var any=lit.some(function(v){return v;});
 if(any){
  g.fillStyle='rgba(120,200,255,0.8)';
  for(i=0;i<chain.length-1;i++){
   var f=(t*0.8+i*0.3)%1;
   var px=chain[i].x+(chain[i+1].x-chain[i].x)*f;
   var py=chain[i].y+(chain[i+1].y-chain[i].y)*f;
   g.beginPath();g.arc(px,py,2.5,0,7);g.fill();
  }
 }
 // stars
 for(i=0;i<stars.length;i++){
  var st=stars[i];
  if(lit[i]){g.shadowColor='#5fd0ff';g.shadowBlur=18;}
  g.fillStyle=lit[i]?'#bdeaff':'#2a3262';
  g.beginPath();g.arc(st.x,st.y,lit[i]?11:8,0,7);g.fill();
  g.shadowBlur=0;
 }
 g.fillStyle='#cfd6ff';g.font='11px sans-serif';g.textAlign='center';
 g.fillText('my guess at a water jar, not a real map (check)',W/2,H-8);
 requestAnimationFrame(draw);
}
requestAnimationFrame(draw);
})();
