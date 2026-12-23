(function(){
'use strict';
var cv=document.getElementById('sky'),ctx=cv.getContext('2d');
var W=cv.width,H=cv.height,cx=W/2,cy=H/2;
var statusEl=document.getElementById('status');
var speedEl=document.getElementById('speed');
var soundBtn=document.getElementById('sound');
var readoutEl=document.getElementById('readout');
var compareEl=document.getElementById('compare');
var approachEl=document.getElementById('approach');
var bandsEl=document.getElementById('bands');
var bandNoteEl=document.getElementById('bandnote');

// Invented scale: 1 AU = 80 px (check: Earth ~1 AU, Mars ~1.5 AU)
var AU=80;
var earthR=1.0*AU, marsR=1.52*AU;

// Three made-up Amor-like rocks: perihelion a bit outside Earth's orbit.
var rocks=[
 {name:'Rock Biscuit', peri:1.12, apo:2.6, rot:0.5, note:262, line:'Biscuit swings in close, then wanders out past Mars.'},
 {name:'Rock Ball',    peri:1.25, apo:3.0, rot:2.4, note:330, line:'Ball is lazy: a long thin loop, mostly far away.'},
 {name:'Rock Stick',   peri:1.05, apo:2.2, rot:4.2, note:392, line:'Stick comes nearest to Earth\'s orbit but still misses it.'}
];

// Seven rainbow bands for the gap meter. Each band is 0.1 AU of gap
// from Earth's orbit, nearest first (red) to farthest (violet).
var bandCols=['#e5484d','#f08c3a','#f2c14e','#6fcf7a','#4aa8e0','#5b6ad8','#a56be0'];
var bandNames=['red','orange','yellow','green','blue','indigo','violet'];
var bandNotes=[262,294,330,349,392,440,494];
var BAND_W=0.1;
var bandEls=[];

var cur=0, running=false, t=0, trail=[], audio=null, soundOn=false, lastBeep=0;
var bestGap=[9,9,9];
var lastBand=-1;
var nextBtn=document.getElementById('next');

function ellipse(r){
 var a=(r.peri+r.apo)/2, e=(r.apo-r.peri)/(r.apo+r.peri);
 return {a:a,e:e,b:a*Math.sqrt(1-e*e)};
}
function pos(r,M){
 var o=ellipse(r),E=M;
 for(var i=0;i<6;i++){E=M+o.e*Math.sin(E);}
 var x=o.a*(Math.cos(E)-o.e), y=o.b*Math.sin(E);
 var c=Math.cos(r.rot), s=Math.sin(r.rot);
 return {x:cx+(x*c-y*s)*AU, y:cy+(x*s+y*c)*AU, d:o.a*(1-o.e*Math.cos(E))};
}
function periPos(r){return pos(r,0);}

function drawOrbit(r,col,w){
 ctx.beginPath();
 for(var i=0;i<=120;i++){
  var p=pos(r,i/120*Math.PI*2);
  if(i===0)ctx.moveTo(p.x,p.y);else ctx.lineTo(p.x,p.y);
 }
 ctx.strokeStyle=col;ctx.lineWidth=w;ctx.stroke();
}
function circle(rad,col,dash){
 ctx.beginPath();ctx.arc(cx,cy,rad,0,Math.PI*2);
 ctx.setLineDash(dash||[]);ctx.strokeStyle=col;ctx.lineWidth=1;ctx.stroke();ctx.setLineDash([]);
}
function dot(x,y,rad,col){ctx.beginPath();ctx.arc(x,y,rad,0,Math.PI*2);ctx.fillStyle=col;ctx.fill();}

var stars=[];
for(var i=0;i<60;i++)stars.push([Math.random()*W,Math.random()*H,Math.random()*1.2+.3]);

function drawMarker(r,active){
 var p=periPos(r);
 ctx.beginPath();
 ctx.moveTo(p.x-6,p.y);ctx.lineTo(p.x,p.y-6);ctx.lineTo(p.x+6,p.y);ctx.lineTo(p.x,p.y+6);ctx.closePath();
 ctx.strokeStyle=active?'#f2c14e':'#5a5f9a';
 ctx.lineWidth=active?2:1;ctx.stroke();
 if(active){
  ctx.fillStyle='#f2c14e';ctx.font='10px sans-serif';
  ctx.fillText('closest',p.x+9,p.y+14);
 }
}

function draw(){
 ctx.clearRect(0,0,W,H);
 for(var i=0;i<stars.length;i++)dot(stars[i][0],stars[i][1],stars[i][2],'#5a5f9a');
 circle(earthR,'#3b82c4');
 circle(marsR,'#b5543a',[4,4]);
 dot(cx,cy,7,'#f2c14e');
 ctx.fillStyle='#9fc4ee';ctx.font='11px sans-serif';ctx.fillText('Earth orbit',cx+earthR*0.72,cy-earthR*0.72-4);
 ctx.fillStyle='#d58a74';ctx.fillText('Mars orbit',cx+marsR*0.72,cy+marsR*0.72+12);
 for(var k=0;k<rocks.length;k++){
  drawOrbit(rocks[k],k===cur?'#9fe0c0':'#3d4a7a',k===cur?2:1);
  drawMarker(rocks[k],k===cur);
 }
 if(trail.length>1){
  ctx.beginPath();ctx.moveTo(trail[0].x,trail[0].y);
  for(var j=1;j<trail.length;j++)ctx.lineTo(trail[j].x,trail[j].y);
  ctx.strokeStyle='rgba(242,193,78,0.5)';ctx.lineWidth=1.5;ctx.stroke();
 }
 var p=pos(rocks[cur],t);
 dot(p.x,p.y,6,'#c9c2b0');
 dot(p.x+9,p.y-9,4,'#f2c14e');
 ctx.fillStyle='#e8e6f2';ctx.font='11px sans-serif';ctx.fillText(rocks[cur].name,p.x+14,p.y-12);
}

// ---- rainbow gap meter ----
function buildBands(){
 if(!bandsEl)return;
 for(var i=0;i<7;i++){
  var d=document.createElement('div');
  d.className='band';
  d.style.background=bandCols[i];
  d.setAttribute('title',bandNames[i]);
  var lab=document.createElement('span');
  lab.textContent=(i*BAND_W).toFixed(1)+'+';
  d.appendChild(lab);
  bandsEl.appendChild(d);
  bandEls.push(d);
 }
}
function bandIndex(gap){
 var b=Math.floor(gap/BAND_W);
 if(b<0)b=0;
 return b;// can be >6 meaning past violet
}
function updateBands(gap){
 if(!bandEls.length)return;
 var b=bandIndex(gap);
 for(var i=0;i<7;i++){
  if(i===b)bandEls[i].classList.add('on');
  else bandEls[i].classList.remove('on');
 }
 var best=bandIndex(bestGap[cur]<9?bestGap[cur]:99);
 for(var j=0;j<7;j++){
  if(j===best&&bestGap[cur]<9)bandEls[j].classList.add('best');
  else bandEls[j].classList.remove('best');
 }
 if(bandNoteEl){
  if(b>6)bandNoteEl.textContent='Farther than the violet band: more than 0.7 AU from Earth\'s orbit (invented numbers, check).';
  else bandNoteEl.textContent='In the '+bandNames[b]+' band: '+(b*BAND_W).toFixed(1)+' to '+((b+1)*BAND_W).toFixed(1)+' AU from Earth\'s orbit (invented numbers, check).';
 }
 if(b!==lastBand){
  lastBand=b;
  if(running&&b<7)beep(bandNotes[b]);
 }
}

function updateReadout(d){
 if(!readoutEl)return;
 var gapEarth=Math.max(0,d-1.0);
 readoutEl.textContent='Distance from Sun: '+d.toFixed(2)+' AU. Gap to Earth\'s orbit: '+gapEarth.toFixed(2)+' AU (invented numbers, check).';
 if(gapEarth<bestGap[cur])bestGap[cur]=gapEarth;
 if(approachEl){
  approachEl.textContent='Closest the '+rocks[cur].name+' has come so far this visit: '+bestGap[cur].toFixed(2)+' AU from Earth\'s orbit. Its true closest point is '+(rocks[cur].peri-1).toFixed(2)+' AU (invented, check).';
 }
 updateBands(gapEarth);
}

function buildCompare(){
 if(!compareEl)return;
 var rows=[
  ['Amor','perihelion just outside Earth\'s orbit, so it never crosses it (check)'],
  ['Apollo','crosses Earth\'s orbit, coming from outside (check)'],
  ['Aten','spends most of its orbit inside Earth\'s, crossing it from within (check)']
 ];
 rows.forEach(function(r){
  var li=document.createElement('li');
  var b=document.createElement('strong');b.textContent=r[0]+': ';
  li.appendChild(b);li.appendChild(document.createTextNode(r[1]));
  compareEl.appendChild(li);
 });
}

function beep(freq){
 if(!soundOn)return;
 try{
  if(!audio)audio=new (window.AudioContext||window.webkitAudioContext)();
  var o=audio.createOscillator(),g=audio.createGain();
  o.type='sine';o.frequency.value=freq;
  g.gain.setValueAtTime(0.0001,audio.currentTime);
  g.gain.exponentialRampToValueAtTime(0.12,audio.currentTime+0.02);
  g.gain.exponentialRampToValueAtTime(0.0001,audio.currentTime+0.4);
  o.connect(g);g.connect(audio.destination);o.start();o.stop(audio.currentTime+0.45);
 }catch(e){}
}

function choose(i){
 cur=i;trail=[];t=0;bestGap[cur]=9;lastBand=-1;
 statusEl.textContent=rocks[cur].name+' chosen. '+rocks[cur].line;
}

function step(){
 var p=pos(rocks[cur],t);
 if(running){
  var sp=parseInt(speedEl.value,10);
  t+=0.004*sp*(1.8/Math.max(p.d,1));
  p=pos(rocks[cur],t);
  trail.push({x:p.x,y:p.y});
  if(trail.length>200)trail.shift();
  var closest=rocks[cur].peri;
  if(p.d<closest+0.15){
   statusEl.textContent=rocks[cur].name+' is near its closest point, outside Earth\'s orbit.';
  }else if(p.d>1.52){
   statusEl.textContent=rocks[cur].name+' is past Mars now, far out.';
  }else{
   statusEl.textContent=rocks[cur].line;
  }
 }
 updateReadout(p.d);
 draw();
 requestAnimationFrame(step);
}

cv.addEventListener('click',function(ev){
 var rect=cv.getBoundingClientRect();
 var mx=(ev.clientX-rect.left)*(W/rect.width);
 var my=(ev.clientY-rect.top)*(H/rect.height);
 var best=-1,bd=1e9;
 for(var k=0;k<rocks.length;k++){
  for(var i=0;i<120;i++){
   var p=pos(rocks[k],i/120*Math.PI*2);
   var dx=p.x-mx,dy=p.y-my,d=dx*dx+dy*dy;
   if(d<bd){bd=d;best=k;}
  }
 }
 if(best>=0&&bd<18*18&&best!==cur){choose(best);}
 else if(best<0||bd>=18*18){statusEl.textContent='Tap close to an orbit line to pick that rock.';}
});

document.getElementById('sniff').addEventListener('click',function(){
 running=!running;
 this.textContent=running?'Pause':'Sniff along the rock';
 if(!running)statusEl.textContent='Paused. The dog-dot is resting.';
});
nextBtn.addEventListener('click',function(){choose((cur+1)%rocks.length);});
soundBtn.addEventListener('click',function(){
 soundOn=!soundOn;
 soundBtn.textContent='Sound: '+(soundOn?'on':'off');
 if(soundOn)beep(262);
});

var facts=[
 'Amor asteroids are a group whose orbits come close to Earth\'s but do not cross it (check).',
 'The group is named after 1221 Amor, one of the first of its kind found (check).',
 'Many Amors cross Mars\'s orbit, so Mars could in principle tug them over millions of years (check).',
 'Being an Amor does not mean it will hit us; their closest approaches are still usually far (check).',
 'Dogs cannot smell asteroids, but a dog can smell rain coming, which is a bit like noticing a visitor early (check).',
 'The orbits drawn here are invented for the toy and are not the real paths of any named rock (check).',
 'The diamond markers show where each invented orbit is closest to the Sun, which is also where it comes nearest Earth\'s path (check).',
 'The rainbow gap meter is just my own way of colouring distance: red is nearest Earth\'s orbit, violet is farther (check).'
];
var ul=document.getElementById('facts');
facts.forEach(function(f){var li=document.createElement('li');li.textContent=f;ul.appendChild(li);});

buildBands();
buildCompare();
step();
})();
