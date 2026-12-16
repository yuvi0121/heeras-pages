(function(){
'use strict';
// Self-contained Acehnese kitchen card for bread-sky-ladder.
// Appends itself to <main>. Needs no other file.
var host=document.querySelector('main');
if(!host){return;}
var sec=document.createElement('section');
sec.className='facts aceh';
sec.innerHTML=''
+'<h2>Acehnese kitchen</h2>'
+'<p>Tap a dish card, then sniff its spices. Each spice is a little scent star.</p>'
+'<div class="controls" id="aceh-dishes"></div>'
+'<canvas id="aceh-cv" width="640" height="200" aria-label="Spice stars above a dish"></canvas>'
+'<p id="aceh-msg">Pick a dish.</p>'
+'<div class="controls"><button id="aceh-sniff">Sniff</button></div>'
+'<p class="tiny">All of this is from memory and may be wrong. Every claim is tagged (check). Please verify with a real cook or a real book.</p>';
host.appendChild(sec);

var dishes=[
 {n:'Roti canai',
  say:'A flaky, flipped flatbread, eaten in Aceh with a curry dip (check). It is a cousin of bread from South India and Malaysia (check).',
  spices:['ghee','flour','curry leaf','cumin']},
 {n:'Mie Aceh',
  say:'Thick yellow noodles in a spicy sauce, often with beef, goat or seafood (check). The warm smell is cumin, cardamom and chili (check).',
  spices:['chili','garlic','cardamom','cumin','shallot']},
 {n:'Kuah beulangong',
  say:'A thick curry cooked in a big pot, said to be made for gatherings (check). I do not know the exact recipe (check).',
  spices:['coconut','turmeric','lemongrass','chili']},
 {n:'Acehnese coffee',
  say:'Aceh has a strong coffee culture, with coffee shops full of talk (check). Gayo highland beans come from near there (check).',
  spices:['coffee','roast','sugar']}
];
var cur=0, lit=[], audio=null;
var box=document.getElementById('aceh-dishes');
var msg=document.getElementById('aceh-msg');
var cv=document.getElementById('aceh-cv');
var c=cv.getContext('2d');
var W=cv.width,H=cv.height;

function ac(){
 if(!audio){var A=window.AudioContext||window.webkitAudioContext;if(A){audio=new A();}}
 return audio;
}
function tone(f,len){
 var a=ac();if(!a){return;}
 var o=a.createOscillator(),g=a.createGain();
 o.type='sine';o.frequency.value=f;
 g.gain.setValueAtTime(0.0001,a.currentTime);
 g.gain.exponentialRampToValueAtTime(0.2,a.currentTime+0.02);
 g.gain.exponentialRampToValueAtTime(0.0001,a.currentTime+(len||0.6));
 o.connect(g);g.connect(a.destination);
 o.start();o.stop(a.currentTime+(len||0.6)+0.05);
}
var scale=[220,261.63,293.66,329.63,392,440];

function build(){
 var d=dishes[cur],i;
 lit=[];
 for(i=0;i<d.spices.length;i++){
  lit.push({x:60+i*(W-120)/Math.max(1,d.spices.length-1),y:70+((i%2)*40),glow:0,smell:[]});
 }
 msg.textContent=d.n+': '+d.say;
}
function mkButtons(){
 dishes.forEach(function(d,i){
  var b=document.createElement('button');
  b.textContent=d.n;
  b.onclick=function(){cur=i;build();};
  box.appendChild(b);
 });
}
mkButtons();
build();

function hit(i){
 var s=lit[i];
 s.glow=1;
 tone(scale[i%scale.length]);
 var k;
 for(k=0;k<6;k++){s.smell.push({x:s.x+(Math.random()-0.5)*12,y:s.y,vy:0.4+Math.random()*0.6,ph:Math.random()*6.28,life:1});}
 msg.textContent=dishes[cur].n+': '+dishes[cur].spices[i]+' (check)';
}
cv.addEventListener('click',function(e){
 var r=cv.getBoundingClientRect();
 var x=(e.clientX-r.left)*W/r.width,y=(e.clientY-r.top)*H/r.height;
 var best=-1,bd=1e9,j;
 for(j=0;j<lit.length;j++){var d=Math.hypot(lit[j].x-x,lit[j].y-y);if(d<bd){bd=d;best=j;}}
 if(bd<45){hit(best);}
});
document.getElementById('aceh-sniff').onclick=function(){
 var i,delay=0;
 for(i=0;i<lit.length;i++){
  (function(idx){setTimeout(function(){hit(idx);},delay);})(i);
  delay+=350;
 }
};

function frame(t){
 c.fillStyle='#101840';c.fillRect(0,0,W,H);
 var k;
 for(k=0;k<30;k++){
  c.fillStyle='rgba(255,255,255,'+(0.15+0.15*Math.sin(t/600+k*2))+')';
  c.fillRect((k*89)%W,(k*47)%(H-40),2,2);
 }
 // bowl
 c.fillStyle='#8a5a3a';
 c.beginPath();c.ellipse(W/2,H-30,110,26,0,0,Math.PI);c.fill();
 c.fillStyle='#c98f4f';
 c.beginPath();c.ellipse(W/2,H-30,110,10,0,0,6.283);c.fill();
 // thread between spice stars
 c.strokeStyle='rgba(243,201,105,0.3)';c.lineWidth=1.5;
 c.beginPath();
 lit.forEach(function(s,j){if(j===0){c.moveTo(s.x,s.y);}else{c.lineTo(s.x,s.y);}});
 c.stroke();
 var d=dishes[cur];
 lit.forEach(function(s,j){
  s.glow*=0.97;
  c.fillStyle='rgba(243,201,105,'+(0.45+s.glow*0.55)+')';
  c.beginPath();c.arc(s.x,s.y,9+s.glow*6,0,6.283);c.fill();
  c.fillStyle='#cfd6ff';c.font='13px sans-serif';
  c.fillText(d.spices[j],s.x-22,s.y-18);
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
