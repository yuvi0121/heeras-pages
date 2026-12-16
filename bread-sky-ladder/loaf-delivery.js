(function(){
'use strict';
// Self-contained loaf delivery card for bread-sky-ladder.
// A little train brings a loaf to the Cool star on a ladder of five stars.
// Appends itself to <main>. Needs no other file.
var host=document.querySelector('main');
if(!host){return;}
var sec=document.createElement('section');
sec.className='facts delivery';
sec.innerHTML=''
+'<h2>Loaf delivery</h2>'
+'<p>A small train carries a warm loaf up the sky ladder. Press Deliver and watch it climb to the Cool star.</p>'
+'<div class="controls"><button id="ld-go">Deliver</button><button id="ld-reset">Reset</button></div>'
+'<canvas id="ld-cv" width="640" height="240" aria-label="A loaf climbs a ladder of stars"></canvas>'
+'<p id="ld-msg">The loaf is waiting at the oven.</p>'
+'<p class="tiny">This is a drawing, not real bread science. The stage names are from memory and tagged (check). Please verify with a real baker.</p>';
host.appendChild(sec);

var cv=document.getElementById('ld-cv');
var c=cv.getContext('2d');
var W=cv.width,H=cv.height;
var msg=document.getElementById('ld-msg');
var audio=null;
function ac(){
 if(!audio){var A=window.AudioContext||window.webkitAudioContext;if(A){try{audio=new A();}catch(e){audio=null;}}}
 return audio;
}
function tone(f,len){
 var a=ac();if(!a){return;}
 try{
  var o=a.createOscillator(),g=a.createGain();
  o.type='triangle';o.frequency.value=f;
  g.gain.setValueAtTime(0.0001,a.currentTime);
  g.gain.exponentialRampToValueAtTime(0.2,a.currentTime+0.02);
  g.gain.exponentialRampToValueAtTime(0.0001,a.currentTime+(len||0.5));
  o.connect(g);g.connect(a.destination);
  o.start();o.stop(a.currentTime+(len||0.5)+0.05);
 }catch(e){}
}

var stars=[
 {n:'Oven',f:220,say:'The loaf comes out of the oven, hot and crackling (check).'},
 {n:'Rack',f:261.63,say:'It sits on a rack so steam can leave (check).'},
 {n:'Warm',f:293.66,say:'Still warm. The smell is the best part (check).'},
 {n:'Cut',f:311.13,say:'A first slice, with a blue note in the chord (check).'},
 {n:'Cool',f:329.63,say:'The Cool star: the loaf is finally cool enough to rest (check).'}
];
var pos=[],i;
for(i=0;i<stars.length;i++){
 pos.push({x:70+i*(W-140)/(stars.length-1),y:H-50-i*((H-100)/(stars.length-1)),glow:0});
}
var t=0,running=false,target=0,sparks=[];

function lerp(a,b,u){return a+(b-a)*u;}
function loafAt(t){
 var seg=Math.min(stars.length-1,Math.floor(t));
 var nxt=Math.min(stars.length-1,seg+1);
 var u=Math.min(1,t-seg);
 return {x:lerp(pos[seg].x,pos[nxt].x,u),y:lerp(pos[seg].y,pos[nxt].y,u)};
}
function draw(){
 c.clearRect(0,0,W,H);
 c.fillStyle='#0b1030';c.fillRect(0,0,W,H);
 // thread
 c.strokeStyle='rgba(200,200,255,0.3)';c.lineWidth=2;
 c.beginPath();
 for(i=0;i<pos.length;i++){if(i===0){c.moveTo(pos[i].x,pos[i].y);}else{c.lineTo(pos[i].x,pos[i].y);}}
 c.stroke();
 // stars
 for(i=0;i<pos.length;i++){
  var p=pos[i];
  var r=9+p.glow*8;
  c.fillStyle=p.glow>0.05?'#ffe28a':'#c8cdf0';
  c.beginPath();c.arc(p.x,p.y,r,0,6.2832);c.fill();
  c.fillStyle='#9aa3d8';c.font='13px sans-serif';c.textAlign='center';
  c.fillText(stars[i].n,p.x,p.y+26);
  p.glow*=0.94;
 }
 // sparks
 for(i=sparks.length-1;i>=0;i--){
  var s=sparks[i];
  s.x+=s.vx;s.y+=s.vy;s.life-=0.02;
  if(s.life<=0){sparks.splice(i,1);continue;}
  c.fillStyle='rgba(255,220,150,'+s.life+')';
  c.beginPath();c.arc(s.x,s.y,2,0,6.2832);c.fill();
 }
 // loaf
 var L=loafAt(t);
 c.fillStyle='#c98a3c';
 c.beginPath();c.ellipse(L.x,L.y-16,18,10,0,0,6.2832);c.fill();
 c.strokeStyle='#7a4a16';c.lineWidth=2;
 c.beginPath();c.moveTo(L.x-8,L.y-20);c.lineTo(L.x-2,L.y-12);
 c.moveTo(L.x+2,L.y-21);c.lineTo(L.x+8,L.y-13);c.stroke();
 // little train wheels
 c.fillStyle='#444';
 c.beginPath();c.arc(L.x-10,L.y-4,4,0,6.2832);c.fill();
 c.beginPath();c.arc(L.x+10,L.y-4,4,0,6.2832);c.fill();
}
function arrive(k){
 pos[k].glow=1;
 tone(stars[k].f,0.7);
 msg.textContent=stars[k].n+': '+stars[k].say;
 for(var j=0;j<10;j++){
  sparks.push({x:pos[k].x,y:pos[k].y,vx:(Math.random()-0.5)*2,vy:-Math.random()*1.5-0.3,life:1});
 }
}
var lastK=-1;
function loop(){
 if(running){
  t+=0.012;
  var k=Math.floor(t+0.001);
  if(k!==lastK&&k<stars.length){lastK=k;arrive(k);}
  if(t>=stars.length-1){
   t=stars.length-1;running=false;
   msg.textContent='Delivered! The loaf rests at the Cool star. (check)';
  }
 }
 draw();
 requestAnimationFrame(loop);
}
document.getElementById('ld-go').onclick=function(){
 if(running){return;}
 if(t>=stars.length-1){t=0;lastK=-1;}
 running=true;
};
document.getElementById('ld-reset').onclick=function(){
 running=false;t=0;lastK=-1;sparks=[];
 msg.textContent='The loaf is waiting at the oven.';
};
// tap a star to hear it
cv.addEventListener('click',function(e){
 var r=cv.getBoundingClientRect();
 var x=(e.clientX-r.left)*W/r.width,y=(e.clientY-r.top)*H/r.height;
 for(var j=0;j<pos.length;j++){
  var dx=x-pos[j].x,dy=y-pos[j].y;
  if(dx*dx+dy*dy<22*22){arrive(j);break;}
 }
});
loop();
})();
