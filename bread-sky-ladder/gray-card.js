(function(){
'use strict';
// Self-contained Gray's Anatomy card for bread-sky-ladder.
// Appends itself to <main>. Needs no other file.
var host=document.querySelector('main');
if(!host){return;}
var sec=document.createElement('section');
sec.className='facts gray-card';
sec.innerHTML=''
+'<h2>Gray\'s Anatomy: a dog counts the hip bone</h2>'
+'<p>A book of the body (check). Here the hip bone is a ring of stars. Tap a star to hear it and read a line, or press Trace and a bone-coloured thread walks round the hip.</p>'
+'<canvas id="gr-cv" width="640" height="240" aria-label="Stars marking parts of the hip bone"></canvas>'
+'<p id="gr-msg">Tap a star.</p>'
+'<div class="controls"><button id="gr-trace">Trace</button></div>'
+'<p class="tiny">Everything here is from memory and every claim is tagged (check). I have not looked any of it up. Please verify with a real anatomy book before trusting it.</p>';
host.appendChild(sec);

var parts=[
 {n:'Ilium',say:'The wide upper wing of the hip bone, the part you feel at your side (check).',f:196},
 {n:'Ischium',say:'The lower back part, the bit you sit on (check).',f:220},
 {n:'Pubis',say:'The front part, joining its partner at the middle (check).',f:246.94},
 {n:'Acetabulum',say:'The cup where the top of the thigh bone sits to make the hip joint (check).',f:293.66},
 {n:'Acetabular notch',say:'A gap in the rim of that cup, low down (check). I am not sure how it is described in the book (check).',f:329.63},
 {n:'Obturator foramen',say:'A big hole in the hip bone, mostly closed over by a thin sheet (check).',f:392}
];
var cv=document.getElementById('gr-cv');
var c=cv.getContext('2d');
var W=cv.width,H=cv.height;
var msg=document.getElementById('gr-msg');
var audio=null,i;
var st=[];
for(i=0;i<parts.length;i++){
 var a=-Math.PI/2+i*(Math.PI*2/parts.length);
 st.push({x:W/2+Math.cos(a)*150,y:H/2+Math.sin(a)*78,glow:0,dots:[]});
}
var tracing=-1,traceT=0;

function ac(){
 if(!audio){var A=window.AudioContext||window.webkitAudioContext;if(A){audio=new A();}}
 return audio;
}
function tone(f,len){
 var a=ac();if(!a){return;}
 try{
 var o=a.createOscillator(),g=a.createGain();
 o.type='triangle';o.frequency.value=f;
 g.gain.setValueAtTime(0.0001,a.currentTime);
 g.gain.exponentialRampToValueAtTime(0.2,a.currentTime+0.02);
 g.gain.exponentialRampToValueAtTime(0.0001,a.currentTime+(len||0.6));
 o.connect(g);g.connect(a.destination);
 o.start();o.stop(a.currentTime+(len||0.6)+0.05);
 }catch(e){}
}
function hit(j){
 var s=st[j],k;
 s.glow=1;
 tone(parts[j].f);
 for(k=0;k<5;k++){s.dots.push({x:s.x+(Math.random()-0.5)*12,y:s.y,vy:0.3+Math.random()*0.5,ph:Math.random()*6.28,life:1});}
 msg.textContent=parts[j].n+': '+parts[j].say;
}
cv.addEventListener('click',function(e){
 var r=cv.getBoundingClientRect();
 var x=(e.clientX-r.left)*W/r.width,y=(e.clientY-r.top)*H/r.height;
 var best=-1,bd=1e9,j;
 for(j=0;j<st.length;j++){var d=Math.hypot(st[j].x-x,st[j].y-y);if(d<bd){bd=d;best=j;}}
 if(bd<45){hit(best);}
});
document.getElementById('gr-trace').onclick=function(){
 tracing=0;traceT=0;
};

function frame(t){
 c.fillStyle='#101840';c.fillRect(0,0,W,H);
 var k;
 for(k=0;k<30;k++){
  c.fillStyle='rgba(255,255,255,'+(0.15+0.15*Math.sin(t/600+k*2))+')';
  c.fillRect((k*89)%W,(k*47)%(H-20),2,2);
 }
 // ring thread
 c.strokeStyle='rgba(238,228,205,0.35)';c.lineWidth=2;
 c.beginPath();
 st.forEach(function(s,j){if(j===0){c.moveTo(s.x,s.y);}else{c.lineTo(s.x,s.y);}});
 c.closePath();c.stroke();
 // trace walker
 if(tracing>=0){
  traceT++;
  if(traceT>40){traceT=0;hit(tracing);tracing++;if(tracing>=st.length){tracing=-1;}}
  if(tracing>=0){
   var a=st[(tracing+st.length-1)%st.length],b=st[tracing];
   var u=traceT/40;
   c.fillStyle='#eee4cd';
   c.beginPath();c.arc(a.x+(b.x-a.x)*u,a.y+(b.y-a.y)*u,6,0,6.283);c.fill();
  }
 }
 st.forEach(function(s,j){
  s.glow*=0.97;
  c.fillStyle='rgba(243,201,105,'+(0.45+s.glow*0.55)+')';
  c.beginPath();c.arc(s.x,s.y,9+s.glow*6,0,6.283);c.fill();
  c.fillStyle='#cfd6ff';c.font='12px sans-serif';
  c.fillText(parts[j].n,s.x-30,s.y-16);
  var p;
  for(p=s.dots.length-1;p>=0;p--){
   var q=s.dots[p];
   q.life-=0.01;q.y-=q.vy*0.6;q.x+=Math.sin(t/300+q.ph)*0.4;
   if(q.life<=0||q.y<0){s.dots.splice(p,1);continue;}
   c.fillStyle='rgba(235,200,150,'+(q.life*0.5)+')';
   c.beginPath();c.arc(q.x,q.y,2.5,0,6.283);c.fill();
  }
 });
 requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
})();
