(function(){
'use strict';
// Self-contained 'bone' card for bread-sky-ladder.
// Appends itself to <main>. Needs no other file.
var host=document.querySelector('main');
if(!host){return;}
var sec=document.createElement('section');
sec.className='facts bone';
sec.innerHTML=''
+'<h2>Bone and bread: a dog\'s phrases</h2>'
+'<p>Bones and bread both show up in the way people talk. Tap a star to hear it and read the phrase. Press Fetch and a bone rolls along the line.</p>'
+'<canvas id="bone-cv" width="640" height="200" aria-label="Bone stars on a line"></canvas>'
+'<p id="bone-msg">Tap a star.</p>'
+'<div class="controls"><button id="bone-fetch">Fetch the bone</button></div>'
+'<p class="tiny">Phrase meanings are from memory and every claim is tagged (check). Please verify with a real dictionary.</p>';
host.appendChild(sec);

var items=[
 {n:'bone to pick',say:'To have a bone to pick with someone means you have a small quarrel to settle (check).',f:196},
 {n:'bare bones',say:'The bare bones of a thing are just the barest parts, nothing extra (check).',f:220},
 {n:'bread and butter',say:'Your bread and butter is the work that earns your living (check).',f:246.94},
 {n:'breadwinner',say:'The person who earns the money for a household (check).',f:293.66},
 {n:'bone dry',say:'Completely dry, like a bone left in the sun (check).',f:329.63},
 {n:'half a loaf',say:'Half a loaf is better than none: a little is better than nothing (check). Some old sayings put it this way (check).',f:392}
];
var cv=document.getElementById('bone-cv');
var c=cv.getContext('2d');
var W=cv.width,H=cv.height;
var msg=document.getElementById('bone-msg');
var audio=null,i;
var st=[];
for(i=0;i<items.length;i++){
 st.push({x:50+i*(W-100)/(items.length-1),y:100+Math.sin(i*1.1)*32,glow:0,smell:[]});
}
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
 tone(items[j].f);
 for(k=0;k<5;k++){s.smell.push({x:s.x+(Math.random()-0.5)*12,y:s.y,vy:0.4+Math.random()*0.6,ph:Math.random()*6.28,life:1});}
 msg.textContent=items[j].n+': '+items[j].say;
}
cv.addEventListener('click',function(e){
 var r=cv.getBoundingClientRect();
 var x=(e.clientX-r.left)*W/r.width,y=(e.clientY-r.top)*H/r.height;
 var best=-1,bd=1e9,j;
 for(j=0;j<st.length;j++){var d=Math.hypot(st[j].x-x,st[j].y-y);if(d<bd){bd=d;best=j;}}
 if(bd<45){hit(best);}
});
var running=false,pos=0,last=-1;
document.getElementById('bone-fetch').onclick=function(){
 running=true;pos=0;last=-1;
 msg.textContent='The bone rolls off to be fetched.';
};
function drawBone(x,y,rot,size){
 c.save();c.translate(x,y);c.rotate(rot);
 c.fillStyle='#f1ead6';
 c.fillRect(-size,-size*0.3,size*2,size*0.6);
 var sx=[-1,1],sy=[-1,1],a,b;
 for(a=0;a<2;a++){for(b=0;b<2;b++){
  c.beginPath();c.arc(sx[a]*size,sy[b]*size*0.4,size*0.4,0,6.283);c.fill();
 }}
 c.restore();
}
function frame(t){
 c.fillStyle='#101840';c.fillRect(0,0,W,H);
 var k;
 for(k=0;k<30;k++){
  c.fillStyle='rgba(255,255,255,'+(0.15+0.15*Math.sin(t/600+k*2))+')';
  c.fillRect((k*89)%W,(k*47)%(H-50),2,2);
 }
 c.strokeStyle='rgba(243,201,105,0.3)';c.lineWidth=1.5;
 c.beginPath();
 st.forEach(function(s,j){if(j===0){c.moveTo(s.x,s.y);}else{c.lineTo(s.x,s.y);}});
 c.stroke();
 if(running){
  pos+=0.012;
  var idx=Math.floor(pos);
  if(idx>=st.length){running=false;msg.textContent='The bone is back. Good dog (check).';}
  else if(idx!==last){last=idx;hit(idx);}
 }
 if(running){
  var fi=Math.min(pos,st.length-1);
  var a0=Math.floor(fi),a1=Math.min(a0+1,st.length-1),fr=fi-a0;
  var bx=st[a0].x+(st[a1].x-st[a0].x)*fr;
  var by=st[a0].y+(st[a1].y-st[a0].y)*fr+18;
  drawBone(bx,by,t/200,10);
 }
 st.forEach(function(s,j){
  s.glow*=0.97;
  c.fillStyle='rgba(243,201,105,'+(0.45+s.glow*0.55)+')';
  c.beginPath();c.arc(s.x,s.y,9+s.glow*6,0,6.283);c.fill();
  c.fillStyle='#cfd6ff';c.font='12px sans-serif';
  c.fillText(items[j].n,s.x-32,s.y-18);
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
