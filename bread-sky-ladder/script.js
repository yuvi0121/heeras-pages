(function(){
'use strict';
var canvas=document.getElementById('sky');
var ctx=canvas.getContext('2d');
var W=canvas.width,H=canvas.height;
var statusEl=document.getElementById('status');
var warm=document.getElementById('warm');
// six stages, notes from a major pentatonic-ish ladder (check)
var stages=[
 {n:'Mix',f:196.00,say:'Flour, water, salt and yeast meet. A flat, pale smell.'},
 {n:'Knead',f:220.00,say:'Pushing and folding makes the dough stretchy.'},
 {n:'Rise',f:246.94,say:'Yeast breathes out gas and the dough puffs up.'},
 {n:'Shape',f:293.66,say:'Shaped into a round loaf, ready for the oven.'},
 {n:'Bake',f:329.63,say:'Heat browns the crust. This is the smell dogs love.'},
 {n:'Cool',f:392.00,say:'Steam leaves. Wait a little before the first bite.'}
];
var stars=[],i;
for(i=0;i<6;i++){stars.push({x:60+i*104,y:120+Math.sin(i*1.1)*40,lit:0,smell:[]});}
var dough=0.25;   // loaf size 0..1
var crust=0;      // 0 pale .. 1 brown
var rising=false,baking=false;
var audio=null;
function getAudio(){
 if(!audio){var AC=window.AudioContext||window.webkitAudioContext;if(AC){audio=new AC();}}
 return audio;
}
function tone(f,len,vol){
 var a=getAudio();if(!a){return;}
 var o=a.createOscillator(),g=a.createGain();
 o.type='triangle';o.frequency.value=f;
 g.gain.setValueAtTime(0.0001,a.currentTime);
 g.gain.exponentialRampToValueAtTime(vol||0.22,a.currentTime+0.02);
 g.gain.exponentialRampToValueAtTime(0.0001,a.currentTime+(len||0.7));
 o.connect(g);g.connect(a.destination);
 o.start();o.stop(a.currentTime+(len||0.7)+0.05);
}
function say(t){statusEl.textContent=t;}
function puff(s,n){
 var k;
 for(k=0;k<n;k++){s.smell.push({x:s.x+(Math.random()-0.5)*14,y:s.y,vy:0.4+Math.random()*0.7,ph:Math.random()*6.28,life:1});}
}
function hit(idx){
 var s=stars[idx];
 s.lit=1;
 tone(stages[idx].f);
 puff(s,6+Math.round(crust*14));
 say(stages[idx].n+': '+stages[idx].say);
}
canvas.addEventListener('click',function(e){
 var r=canvas.getBoundingClientRect();
 var x=(e.clientX-r.left)*W/r.width,y=(e.clientY-r.top)*H/r.height;
 var best=-1,bd=1e9,j;
 for(j=0;j<stars.length;j++){var d=Math.hypot(stars[j].x-x,stars[j].y-y);if(d<bd){bd=d;best=j;}}
 if(bd<45){hit(best);}
});
document.getElementById('rise').addEventListener('click',function(){
 if(baking){say('Too late, it is baking. Press New dough.');return;}
 rising=true;
 say('Rising... warmth '+warm.value+'%.');
});
document.getElementById('bake').addEventListener('click',function(){
 baking=true;rising=false;
 say('In the oven. Watch the crust darken and smell.');
 tone(stages[4].f,1.2,0.2);
});
document.getElementById('reset').addEventListener('click',function(){
 dough=0.25;crust=0;rising=false;baking=false;
 stars.forEach(function(s){s.lit=0;s.smell=[];});
 say('Fresh dough. Tap a star.');
});
function drawLoaf(t){
 var cx=W/2,cy=H-70;
 var rw=50+dough*110,rh=24+dough*60;
 var r=Math.round(214-crust*70),g=Math.round(180-crust*100),b=Math.round(120-crust*85);
 ctx.fillStyle='rgb('+r+','+g+','+b+')';
 ctx.beginPath();ctx.ellipse(cx,cy,rw,rh,0,Math.PI,0);
 ctx.lineTo(cx+rw,cy+10);ctx.lineTo(cx-rw,cy+10);ctx.closePath();ctx.fill();
 ctx.strokeStyle='rgba(60,30,10,'+(0.2+crust*0.5)+')';ctx.lineWidth=2;
 var s;
 for(s=-1;s<=1;s++){
  ctx.beginPath();ctx.moveTo(cx+s*rw*0.4-8,cy-rh*0.7);ctx.lineTo(cx+s*rw*0.4+8,cy-rh*0.2);ctx.stroke();
 }
 // small dog nose beside the loaf
 var nx=cx-rw-34,ny=cy;
 ctx.fillStyle='#2a2a33';ctx.beginPath();ctx.ellipse(nx,ny,16,11,0,0,6.283);ctx.fill();
 ctx.fillStyle='#000';
 ctx.beginPath();ctx.ellipse(nx-4,ny-1,3,4,0,0,6.283);ctx.fill();
 ctx.beginPath();ctx.ellipse(nx+4,ny-1,3,4,0,0,6.283);ctx.fill();
 var sn=2+Math.sin(t/180)*1.5+crust*3;
 ctx.strokeStyle='rgba(243,201,105,0.55)';ctx.lineWidth=1.5;
 ctx.beginPath();ctx.arc(nx+16,ny-6,sn+5,-0.8,0.8);ctx.stroke();
}
function frame(t){
 ctx.clearRect(0,0,W,H);
 var k;
 for(k=0;k<40;k++){
  ctx.fillStyle='rgba(255,255,255,'+(0.15+0.15*Math.sin(t/700+k*2))+')';
  ctx.fillRect((k*97)%W,(k*53)%(H-120),2,2);
 }
 if(rising){
  dough+=0.0008+Number(warm.value)/100*0.0035;
  if(dough>=1){dough=1;rising=false;say('Fully risen. Shape it, then bake.');}
 }
 if(baking){
  crust+=0.002;
  if(crust>=1){crust=1;baking=false;say('Golden brown. Tap the Cool star.');}
  if(Math.random()<0.2){puff(stars[4],1);}
 }
 // thread joining the stars
 ctx.strokeStyle='rgba(243,201,105,0.3)';ctx.lineWidth=1.5;
 ctx.beginPath();
 stars.forEach(function(s,j){if(j===0){ctx.moveTo(s.x,s.y);}else{ctx.lineTo(s.x,s.y);}});
 ctx.stroke();
 stars.forEach(function(s,j){
  s.lit*=0.97;
  ctx.fillStyle='rgba(243,201,105,'+(0.45+s.lit*0.55)+')';
  ctx.beginPath();ctx.arc(s.x,s.y,9+s.lit*6,0,6.283);ctx.fill();
  ctx.fillStyle='#cfd6ff';ctx.font='13px sans-serif';
  ctx.fillText(stages[j].n,s.x-14,s.y-18);
  var p;
  for(p=s.smell.length-1;p>=0;p--){
   var q=s.smell[p];
   q.life-=0.008;q.y-=q.vy*0.6;q.x+=Math.sin(t/300+q.ph)*0.4;
   if(q.life<=0||q.y<0){s.smell.splice(p,1);continue;}
   ctx.fillStyle='rgba(235,200,150,'+(q.life*0.5)+')';
   ctx.beginPath();ctx.arc(q.x,q.y,2.5,0,6.283);ctx.fill();
  }
 });
 drawLoaf(t);
 requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
})();
