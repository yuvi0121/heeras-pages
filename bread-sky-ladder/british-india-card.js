(function(){
'use strict';
// Self-contained British India bread-and-station card for bread-sky-ladder.
// Appends itself to <main>. Needs no other file.
var host=document.querySelector('main');
if(!host){return;}
var sec=document.createElement('section');
sec.className='facts bi';
sec.innerHTML=''
+'<h2>British India bread route</h2>'
+'<p>A little railway map. Tap a station star to hear it and see what bread or food it might stand for. Press Run to let a bread cart roll along the line.</p>'
+'<canvas id="bi-cv" width="640" height="200" aria-label="Railway line with station stars"></canvas>'
+'<p id="bi-msg">Tap a station.</p>'
+'<div class="controls"><button id="bi-run">Run the bread cart</button></div>'
+'<p class="tiny">Retold from memory; the places, dates and foods are loose and every claim is tagged (check). Please verify with a real book.</p>';
host.appendChild(sec);

var stops=[
 {n:'Calcutta',say:'A big port city and a capital of British India for a long time (check). Bakeries there are said to have made English-style loaves (check).',f:196},
 {n:'Lucknow',say:'Known for rich cooking and soft breads like sheermal (check). I am unsure of the details (check).',f:220},
 {n:'Delhi',say:'Later a capital of British India (check). Tandoor flatbreads are everywhere in the north (check).',f:246.94},
 {n:'Bombay',say:'A port where Parsi bakeries made soft pav-like bread, perhaps from Portuguese bread habits (check).',f:293.66},
 {n:'Madras',say:'A southern port; Anglo-Indian cooks there are linked to mulligatawny soup (check).',f:329.63},
 {n:'Ooty',say:'A hill station where British families went for cool air; tea and toast are the picture in my head (check).',f:392}
];
var cv=document.getElementById('bi-cv');
var c=cv.getContext('2d');
var W=cv.width,H=cv.height;
var msg=document.getElementById('bi-msg');
var audio=null,cart=-1,i;
var st=[];
for(i=0;i<stops.length;i++){
 st.push({x:50+i*(W-100)/(stops.length-1),y:110+Math.sin(i*1.3)*30,glow:0,smell:[]});
}
function ac(){
 if(!audio){var A=window.AudioContext||window.webkitAudioContext;if(A){audio=new A();}}
 return audio;
}
function tone(f,len){
 var a=ac();if(!a){return;}
 var o=a.createOscillator(),g=a.createGain();
 o.type='triangle';o.frequency.value=f;
 g.gain.setValueAtTime(0.0001,a.currentTime);
 g.gain.exponentialRampToValueAtTime(0.2,a.currentTime+0.02);
 g.gain.exponentialRampToValueAtTime(0.0001,a.currentTime+(len||0.6));
 o.connect(g);g.connect(a.destination);
 o.start();o.stop(a.currentTime+(len||0.6)+0.05);
}
function hit(j){
 var s=st[j],k;
 s.glow=1;
 tone(stops[j].f);
 for(k=0;k<6;k++){s.smell.push({x:s.x+(Math.random()-0.5)*12,y:s.y,vy:0.4+Math.random()*0.6,ph:Math.random()*6.28,life:1});}
 msg.textContent=stops[j].n+': '+stops[j].say;
}
cv.addEventListener('click',function(e){
 var r=cv.getBoundingClientRect();
 var x=(e.clientX-r.left)*W/r.width,y=(e.clientY-r.top)*H/r.height;
 var best=-1,bd=1e9,j;
 for(j=0;j<st.length;j++){var d=Math.hypot(st[j].x-x,st[j].y-y);if(d<bd){bd=d;best=j;}}
 if(bd<45){hit(best);}
});
var running=false,pos=0;
document.getElementById('bi-run').onclick=function(){
 running=true;pos=0;cart=-1;
 msg.textContent='The bread cart sets off from the first station.';
};
function frame(t){
 c.fillStyle='#101840';c.fillRect(0,0,W,H);
 var k;
 for(k=0;k<30;k++){
  c.fillStyle='rgba(255,255,255,'+(0.15+0.15*Math.sin(t/600+k*2))+')';
  c.fillRect((k*89)%W,(k*47)%(H-60),2,2);
 }
 // rail line
 c.strokeStyle='rgba(180,150,110,0.7)';c.lineWidth=3;
 c.beginPath();
 st.forEach(function(s,j){if(j===0){c.moveTo(s.x,s.y+14);}else{c.lineTo(s.x,s.y+14);}});
 c.stroke();
 c.strokeStyle='rgba(243,201,105,0.3)';c.lineWidth=1.5;
 c.beginPath();
 st.forEach(function(s,j){if(j===0){c.moveTo(s.x,s.y);}else{c.lineTo(s.x,s.y);}});
 c.stroke();
 if(running){
  pos+=0.012;
  var idx=Math.floor(pos);
  if(idx>=st.length){running=false;msg.textContent='The cart has reached the last station. Cool and fresh (check).';}
  else{
   if(idx!==cart){cart=idx;hit(idx);}
  }
 }
 // cart: a little loaf on the line
 if(running||cart>=0){
  var fi=Math.min(pos,st.length-1);
  var a0=Math.floor(fi),a1=Math.min(a0+1,st.length-1),fr=fi-a0;
  var cx=st[a0].x+(st[a1].x-st[a0].x)*fr;
  var cy=st[a0].y+(st[a1].y-st[a0].y)*fr+14;
  c.fillStyle='#c98f4f';
  c.beginPath();c.ellipse(cx,cy-8,14,9,0,Math.PI,0);c.lineTo(cx+14,cy);c.lineTo(cx-14,cy);c.closePath();c.fill();
  c.fillStyle='#333';
  c.beginPath();c.arc(cx-8,cy+3,3,0,6.283);c.fill();
  c.beginPath();c.arc(cx+8,cy+3,3,0,6.283);c.fill();
 }
 st.forEach(function(s,j){
  s.glow*=0.97;
  c.fillStyle='rgba(243,201,105,'+(0.45+s.glow*0.55)+')';
  c.beginPath();c.arc(s.x,s.y,9+s.glow*6,0,6.283);c.fill();
  c.fillStyle='#cfd6ff';c.font='13px sans-serif';
  c.fillText(stops[j].n,s.x-22,s.y-18);
  var p;
  for(p=s.smell.length-1;p>=0;p--){
   var q=s.smell[p];
   q.life-=0.01;q.y-=q.vy*0.6;q.x+=Math.sin(t/300+q.ph)*0.4;
   if(q.life<=0||q.y<0){s.smell.splice(p,1);continue;}
   c.fillStyle='rgba(235,200,150,'+(q.life*0.5)+')';
   c.beginPath();c.arc(q.x,q.y,2.5,0,6.283);c.fill();
  }
 });
 requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
})();
