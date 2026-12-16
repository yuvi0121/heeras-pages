(function(){
'use strict';
// Self-contained Anglo-Indian kitchen card for bread-sky-ladder.
// Appends itself to <main>. Needs no other file.
var host=document.querySelector('main');
if(!host){return;}
var sec=document.createElement('section');
sec.className='facts anglo';
sec.innerHTML=''
+'<h2>Anglo-Indian kitchen, British India</h2>'
+'<p>Under British India (check), cooks mixed English habits with Indian spices. Tap a dish, then tap its stars to smell it.</p>'
+'<div class="controls" id="ai-dishes"></div>'
+'<canvas id="ai-cv" width="640" height="200" aria-label="Spice stars above an Anglo-Indian dish"></canvas>'
+'<p id="ai-msg">Pick a dish.</p>'
+'<div class="controls"><button id="ai-sniff">Sniff</button></div>'
+'<p class="tiny">Retold from memory and likely wrong in places. Every claim is tagged (check). Please verify with a real cook or a real book.</p>';
host.appendChild(sec);

var dishes=[
 {n:'Mulligatawny',
  say:'A pepper-water soup, said to come from Tamil kitchens and reshaped for British tables (check). Rice and a squeeze of lemon often go in (check).',
  stars:['pepper','cumin','curry leaf','lemon','rice']},
 {n:'Kedgeree',
  say:'Rice, smoked fish and egg, likely a cousin of the Indian dish khichri, eaten at British breakfasts (check).',
  stars:['rice','smoked fish','egg','turmeric','parsley']},
 {n:'Railway mutton curry',
  say:'A mild, gravy-style curry said to have been served on trains in British India, with bread to mop it up (check). I am not sure of the exact recipe (check).',
  stars:['mutton','onion','coconut','chili','bread']},
 {n:'Pepper pot and toast',
  say:'A thing I think of as toast with a spiced dip beside it, to show how English bread met Indian flavours (check). I may be making this pairing up (check).',
  stars:['toast','butter','pepper','mustard seed']}
];
var cur=0, lit=[], audio=null;
var box=document.getElementById('ai-dishes');
var msg=document.getElementById('ai-msg');
var cv=document.getElementById('ai-cv');
var c=cv.getContext('2d');
var W=cv.width,H=cv.height;
var scale=[196,220,246.94,293.66,329.63,392];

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
function build(){
 var d=dishes[cur],i;
 lit=[];
 for(i=0;i<d.stars.length;i++){
  lit.push({x:60+i*(W-120)/Math.max(1,d.stars.length-1),y:70+((i%2)*40),glow:0,smell:[]});
 }
 msg.textContent=d.n+': '+d.say;
}
dishes.forEach(function(d,i){
 var b=document.createElement('button');
 b.textContent=d.n;
 b.onclick=function(){cur=i;build();};
 box.appendChild(b);
});
build();

function hit(i){
 var s=lit[i];
 s.glow=1;
 tone(scale[i%scale.length]);
 var k;
 for(k=0;k<6;k++){s.smell.push({x:s.x+(Math.random()-0.5)*12,y:s.y,vy:0.4+Math.random()*0.6,ph:Math.random()*6.28,life:1});}
 msg.textContent=dishes[cur].n+': '+dishes[cur].stars[i]+' (check)';
}
cv.addEventListener('click',function(e){
 var r=cv.getBoundingClientRect();
 var x=(e.clientX-r.left)*W/r.width,y=(e.clientY-r.top)*H/r.height;
 var best=-1,bd=1e9,j;
 for(j=0;j<lit.length;j++){var d=Math.hypot(lit[j].x-x,lit[j].y-y);if(d<bd){bd=d;best=j;}}
 if(bd<45){hit(best);}
});
document.getElementById('ai-sniff').onclick=function(){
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
 // plate
 c.fillStyle='#d8d4c8';
 c.beginPath();c.ellipse(W/2,H-30,120,22,0,0,6.283);c.fill();
 c.fillStyle='#b8442a';
 c.beginPath();c.ellipse(W/2,H-32,80,12,0,0,6.283);c.fill();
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
  c.fillText(d.stars[j],s.x-24,s.y-18);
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
