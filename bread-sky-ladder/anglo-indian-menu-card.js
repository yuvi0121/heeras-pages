(function(){
'use strict';
// Self-contained Anglo-Indian cuisine menu card for bread-sky-ladder.
// Appends itself to <main>. Needs no other file.
var host=document.querySelector('main');
if(!host){return;}
var sec=document.createElement('section');
sec.className='facts anglo-menu';
sec.innerHTML=''
+'<h2>Anglo-Indian menu: a dog sniffs the table</h2>'
+'<p>A set table, one star per dish. Tap a dish to hear it and read a line. Press Serve and a plate slides along the table, lighting each dish in order.</p>'
+'<canvas id="aim-cv" width="640" height="220" aria-label="A table of Anglo-Indian dishes as stars"></canvas>'
+'<p id="aim-msg">Tap a dish.</p>'
+'<div class="controls"><button id="aim-serve">Serve</button></div>'
+'<p class="tiny">All of this is from memory and every claim is tagged (check). I am not sure of origins or recipes. Please verify with a real cook or a real book.</p>';
host.appendChild(sec);

var dishes=[
 {n:'Pepper water',say:'A thin peppery soup said to be the root of mulligatawny (check).',f:196},
 {n:'Ball curry',say:'Spiced meatballs in gravy, often named as an Anglo-Indian home dish (check).',f:220},
 {n:'Jalfrezi',say:'A stir-fry style curry, thought to be a way of using up leftover meat (check).',f:246.94},
 {n:'Pot roast',say:'A slow-cooked meat dish that is said to blend English roast with Indian spice (check).',f:293.66},
 {n:'Dak bungalow curry',say:'A traveller\'s curry said to be cooked at rest-houses along old roads (check). I do not know the exact recipe (check).',f:329.63},
 {n:'Bread pudding',say:'A sweet dish from stale bread, eaten on both sides of the sea (check).',f:392}
];
var cv=document.getElementById('aim-cv');
var c=cv.getContext('2d');
var W=cv.width,H=cv.height;
var msg=document.getElementById('aim-msg');
var audio=null,i;
var st=[];
for(i=0;i<dishes.length;i++){
 st.push({x:55+i*(W-110)/(dishes.length-1),y:90+Math.sin(i*1.3)*28,glow:0,smell:[]});
}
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
  g.gain.exponentialRampToValueAtTime(0.0001,a.currentTime+(len||0.6));
  o.connect(g);g.connect(a.destination);
  o.start();o.stop(a.currentTime+(len||0.6)+0.05);
 }catch(e){}
}
function hit(j){
 var s=st[j],k;
 s.glow=1;
 tone(dishes[j].f);
 for(k=0;k<6;k++){s.smell.push({x:s.x+(Math.random()-0.5)*12,y:s.y,vy:0.4+Math.random()*0.6,ph:Math.random()*6.28,life:1});}
 msg.textContent=dishes[j].n+': '+dishes[j].say;
}
cv.addEventListener('click',function(e){
 var r=cv.getBoundingClientRect();
 var x=(e.clientX-r.left)*W/r.width,y=(e.clientY-r.top)*H/r.height;
 var best=-1,bd=1e9,j;
 for(j=0;j<st.length;j++){var d=Math.hypot(st[j].x-x,st[j].y-y);if(d<bd){bd=d;best=j;}}
 if(bd<45){hit(best);}
});
var serving=false,pos=0,lastHit=-1;
document.getElementById('aim-serve').onclick=function(){
 serving=true;pos=0;lastHit=-1;
 msg.textContent='The plate slides down the table.';
};
function frame(t){
 c.fillStyle='#101840';c.fillRect(0,0,W,H);
 var k;
 for(k=0;k<30;k++){
  c.fillStyle='rgba(255,255,255,'+(0.15+0.15*Math.sin(t/600+k*2))+')';
  c.fillRect((k*89)%W,(k*47)%(H-80),2,2);
 }
 // table
 c.fillStyle='#6b4a2e';
 c.fillRect(20,H-60,W-40,14);
 c.fillStyle='#4a3220';
 c.fillRect(40,H-46,10,46);
 c.fillRect(W-50,H-46,10,46);
 // thread
 c.strokeStyle='rgba(243,201,105,0.3)';c.lineWidth=1.5;
 c.beginPath();
 st.forEach(function(s,j){if(j===0){c.moveTo(s.x,s.y);}else{c.lineTo(s.x,s.y);}});
 c.stroke();
 // serving plate
 if(serving){
  pos+=2.2;
  var px=40+pos;
  var idx=Math.round((px-55)/((W-110)/(dishes.length-1)));
  if(idx>=0&&idx<dishes.length&&idx!==lastHit&&Math.abs(px-st[idx].x)<8){lastHit=idx;hit(idx);}
  c.fillStyle='#d8d4c8';
  c.beginPath();c.ellipse(px,H-64,26,6,0,0,6.283);c.fill();
  c.fillStyle='#c98f4f';
  c.beginPath();c.ellipse(px,H-66,14,3,0,0,6.283);c.fill();
  if(px>W-40){serving=false;msg.textContent='Table served. Tap a dish to hear it again.';}
 }
 st.forEach(function(s,j){
  s.glow*=0.97;
  c.fillStyle='rgba(243,201,105,'+(0.45+s.glow*0.55)+')';
  c.beginPath();c.arc(s.x,s.y,9+s.glow*6,0,6.283);c.fill();
  c.fillStyle='#cfd6ff';c.font='12px sans-serif';
  c.fillText(dishes[j].n,Math.max(4,s.x-34),s.y-18);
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
