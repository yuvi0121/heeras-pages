(function(){
'use strict';
// Self-contained music-scale card for bread-sky-ladder.
// Appends itself to <main>. Needs no other file.
var host=document.querySelector('main');
if(!host){return;}
var sec=document.createElement('section');
sec.className='facts scale-card';
sec.innerHTML=''
+'<h2>Scales: ladders of notes</h2>'
+'<p>A scale is a set of notes arranged up a ladder, from low to high (check). Pick a scale, tap its stars, or press Climb to walk up and down.</p>'
+'<div class="controls" id="sc-btns"></div>'
+'<canvas id="sc-cv" width="640" height="220" aria-label="Stars on a ladder for a musical scale"></canvas>'
+'<p id="sc-msg">Pick a scale.</p>'
+'<div class="controls"><button id="sc-climb">Climb</button></div>'
+'<p class="tiny">All from memory and possibly wrong. Every claim is tagged (check). Please verify with a real music book or teacher.</p>';
host.appendChild(sec);

// semitone steps from the root (A = 220 Hz)
var scales=[
 {n:'Major',steps:[0,2,4,5,7,9,11,12],
  say:'The familiar do-re-mi scale, eight notes counting the octave (check).'},
 {n:'Natural minor',steps:[0,2,3,5,7,8,10,12],
  say:'Sounds darker or sadder than major to many people (check).'},
 {n:'Pentatonic',steps:[0,2,4,7,9,12],
  say:'Five notes per octave, found in folk music in many places (check).'},
 {n:'Blues',steps:[0,3,5,6,7,10,12],
  say:'A minor pentatonic plus a blue note between the 4th and 5th (check). This is the bread ladder cousin.'},
 {n:'Chromatic',steps:[0,1,2,3,4,5,6,7,8,9,10,11,12],
  say:'Every semitone, twelve steps per octave on a piano (check).'}
];
var cur=0,stars=[],audio=null,walker=null;
var box=document.getElementById('sc-btns');
var msg=document.getElementById('sc-msg');
var cv=document.getElementById('sc-cv');
var c=cv.getContext('2d');
var W=cv.width,H=cv.height;
var ROOT=220;

function ac(){
 if(!audio){var A=window.AudioContext||window.webkitAudioContext;if(A){audio=new A();}}
 return audio;
}
function tone(f){
 var a=ac();if(!a){return;}
 var o=a.createOscillator(),g=a.createGain();
 o.type='triangle';o.frequency.value=f;
 g.gain.setValueAtTime(0.0001,a.currentTime);
 g.gain.exponentialRampToValueAtTime(0.2,a.currentTime+0.02);
 g.gain.exponentialRampToValueAtTime(0.0001,a.currentTime+0.6);
 o.connect(g);g.connect(a.destination);
 o.start();o.stop(a.currentTime+0.65);
}
function build(){
 var s=scales[cur],i,n=s.steps.length;
 stars=[];
 for(i=0;i<n;i++){
  stars.push({x:50+i*(W-100)/Math.max(1,n-1),y:H-40-(s.steps[i]/12)*(H-90),f:ROOT*Math.pow(2,s.steps[i]/12),glow:0,smell:[],semi:s.steps[i]});
 }
 msg.textContent=s.n+': '+s.say;
}
scales.forEach(function(s,i){
 var b=document.createElement('button');
 b.textContent=s.n;
 b.onclick=function(){cur=i;build();};
 box.appendChild(b);
});
build();

function hit(i){
 var s=stars[i],k;
 s.glow=1;tone(s.f);
 for(k=0;k<5;k++){s.smell.push({x:s.x+(Math.random()-0.5)*10,y:s.y,vy:0.4+Math.random()*0.5,ph:Math.random()*6.28,life:1});}
 msg.textContent=scales[cur].n+': step '+(i+1)+', '+s.semi+' semitones above the root (check)';
}
cv.addEventListener('click',function(e){
 var r=cv.getBoundingClientRect();
 var x=(e.clientX-r.left)*W/r.width,y=(e.clientY-r.top)*H/r.height;
 var best=-1,bd=1e9,j;
 for(j=0;j<stars.length;j++){var d=Math.hypot(stars[j].x-x,stars[j].y-y);if(d<bd){bd=d;best=j;}}
 if(bd<40){hit(best);}
});
document.getElementById('sc-climb').onclick=function(){
 var n=stars.length,seq=[],i,delay=0;
 for(i=0;i<n;i++){seq.push(i);}
 for(i=n-2;i>=0;i--){seq.push(i);}
 seq.forEach(function(idx){
  setTimeout(function(){hit(idx);walker=idx;},delay);
  delay+=300;
 });
};

function frame(t){
 c.fillStyle='#101840';c.fillRect(0,0,W,H);
 var k;
 for(k=0;k<28;k++){
  c.fillStyle='rgba(255,255,255,'+(0.15+0.15*Math.sin(t/600+k*2))+')';
  c.fillRect((k*89)%W,(k*47)%(H-30),2,2);
 }
 c.strokeStyle='rgba(243,201,105,0.3)';c.lineWidth=1.5;
 c.beginPath();
 stars.forEach(function(s,j){if(j===0){c.moveTo(s.x,s.y);}else{c.lineTo(s.x,s.y);}});
 c.stroke();
 stars.forEach(function(s,j){
  s.glow*=0.96;
  c.fillStyle='rgba(243,201,105,'+(0.45+s.glow*0.55)+')';
  c.beginPath();c.arc(s.x,s.y,8+s.glow*7,0,6.283);c.fill();
  c.fillStyle='#cfd6ff';c.font='12px sans-serif';
  c.fillText(String(j+1),s.x-4,s.y-14);
  var p;
  for(p=s.smell.length-1;p>=0;p--){
   var q=s.smell[p];
   q.life-=0.01;q.y-=q.vy*0.6;q.x+=Math.sin(t/300+q.ph)*0.4;
   if(q.life<=0||q.y<0){s.smell.splice(p,1);continue;}
   c.fillStyle='rgba(235,200,150,'+(q.life*0.5)+')';
   c.beginPath();c.arc(q.x,q.y,2.4,0,6.283);c.fill();
  }
 });
 requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
})();
