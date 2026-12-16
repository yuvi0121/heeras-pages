(function(){
'use strict';
// Self-contained card for bread-sky-ladder: a Border Collie herding bread stars.
// Appends itself to <main>. Needs no other file.
var host=document.querySelector('main');
if(!host){return;}
var sec=document.createElement('section');
sec.className='facts mealey';
sec.innerHTML=''
+'<h2>Brian Mealey and the herding dog</h2>'
+'<p>I only half know who Brian Mealey is (check). Here a Border Collie herds five bread stars into a pen, to a little piano tune. Tap the sky to send the dog.</p>'
+'<canvas id="bm-cv" width="640" height="220" aria-label="A dog herding stars into a pen"></canvas>'
+'<p id="bm-msg">Tap where you want the dog to run.</p>'
+'<div class="controls"><button id="bm-reset">Scatter the stars</button></div>'
+'<p class="tiny">Border Collies are known as herding dogs, famous for a crouching stare called the eye (check). Piano notes here are a plain scale, not a real tune of anyone\'s (check). I do not know the details of Brian Mealey, so please do not trust any name on this card (check).</p>';
host.appendChild(sec);

var cv=document.getElementById('bm-cv');
var c=cv.getContext('2d');
var msg=document.getElementById('bm-msg');
var W=cv.width,H=cv.height;
var audio=null;
var notes=[261.63,293.66,329.63,392,440];
var pen={x:W-110,y:H-90,w:90,h:70};
var stars=[],dog={x:50,y:H-40,tx:50,ty:H-40},penned=0;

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
function reset(){
 var i;
 stars=[];penned=0;
 for(i=0;i<5;i++){
  stars.push({x:80+Math.random()*(W-300),y:30+Math.random()*(H-100),vx:0,vy:0,done:false,n:i});
 }
 dog.x=50;dog.y=H-40;dog.tx=50;dog.ty=H-40;
 msg.textContent='Tap where you want the dog to run.';
}
reset();
document.getElementById('bm-reset').onclick=reset;
cv.addEventListener('click',function(e){
 var r=cv.getBoundingClientRect();
 dog.tx=(e.clientX-r.left)*W/r.width;
 dog.ty=(e.clientY-r.top)*H/r.height;
});

function frame(t){
 c.fillStyle='#101840';c.fillRect(0,0,W,H);
 var k;
 for(k=0;k<30;k++){
  c.fillStyle='rgba(255,255,255,'+(0.15+0.15*Math.sin(t/600+k*2))+')';
  c.fillRect((k*89)%W,(k*47)%(H-40),2,2);
 }
 // pen
 c.strokeStyle='#c98f4f';c.lineWidth=3;
 c.strokeRect(pen.x,pen.y,pen.w,pen.h);
 // dog moves toward target
 var dx=dog.tx-dog.x,dy=dog.ty-dog.y,d=Math.hypot(dx,dy);
 if(d>2){dog.x+=dx/d*Math.min(3,d);dog.y+=dy/d*Math.min(3,d);}
 // stars flee the dog
 stars.forEach(function(s){
  if(s.done){return;}
  var sx=s.x-dog.x,sy=s.y-dog.y,sd=Math.hypot(sx,sy);
  if(sd<70&&sd>0){s.vx+=sx/sd*0.35;s.vy+=sy/sd*0.35;}
  s.vx*=0.92;s.vy*=0.92;
  s.x+=s.vx;s.y+=s.vy;
  if(s.x<10){s.x=10;s.vx*=-0.5;}
  if(s.x>W-10){s.x=W-10;s.vx*=-0.5;}
  if(s.y<10){s.y=10;s.vy*=-0.5;}
  if(s.y>H-10){s.y=H-10;s.vy*=-0.5;}
  if(s.x>pen.x&&s.x<pen.x+pen.w&&s.y>pen.y&&s.y<pen.y+pen.h){
   s.done=true;penned++;
   tone(notes[s.n%notes.length]);
   msg.textContent=penned+' of 5 stars penned.'+(penned===5?' All in! Good dog.':'');
  }
 });
 stars.forEach(function(s){
  c.fillStyle=s.done?'#f3c969':'#e8d2a0';
  c.beginPath();c.arc(s.x,s.y,8,0,6.283);c.fill();
  c.fillStyle='#8a5a3a';
  c.beginPath();c.ellipse(s.x,s.y-1,6,3,0,0,6.283);c.fill();
 });
 // dog: body, head, ears, tail
 c.fillStyle='#fff';c.beginPath();c.ellipse(dog.x,dog.y,16,9,0,0,6.283);c.fill();
 c.fillStyle='#111';c.beginPath();c.arc(dog.x+(dx>=0?14:-14),dog.y-4,7,0,6.283);c.fill();
 c.beginPath();c.moveTo(dog.x-(dx>=0?16:-16),dog.y);c.lineTo(dog.x-(dx>=0?26:-26),dog.y-8+Math.sin(t/120)*4);c.lineTo(dog.x-(dx>=0?16:-16),dog.y-3);c.fill();
 requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
})();
