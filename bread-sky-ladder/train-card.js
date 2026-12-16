(function(){
'use strict';
// Self-contained steam-train delivery toy for bread-sky-ladder.
var host=document.querySelector('main');
if(!host){return;}
var sec=document.createElement('section');
sec.className='facts train';
sec.innerHTML=''
+'<h2>Bread train</h2>'
+'<canvas id="train-cv" width="640" height="150" aria-label="A steam train carrying bread"></canvas>'
+'<div class="controls">'
+'<button id="train-go">Send the train</button>'
+'<button id="train-whistle">Whistle</button>'
+'</div>'
+'<p id="train-msg">Press send. Loaves ride in the open cars.</p>'
+'<p class="tiny">Steam engines burn coal or wood to boil water, and the steam pushes pistons (check).</p>';
host.appendChild(sec);
var cv=document.getElementById('train-cv');
var c=cv.getContext('2d');
var W=cv.width,H=cv.height;
var msg=document.getElementById('train-msg');
var x=-420,run=false,steam=[];
var audio=null;
function ac(){
 if(!audio){var A=window.AudioContext||window.webkitAudioContext;if(A){audio=new A();}}
 return audio;
}
function whistle(){
 var a=ac();if(!a){return;}
 var o=a.createOscillator(),g=a.createGain();
 o.type='square';o.frequency.setValueAtTime(330,a.currentTime);
 o.frequency.linearRampToValueAtTime(392,a.currentTime+0.5);
 g.gain.setValueAtTime(0.0001,a.currentTime);
 g.gain.exponentialRampToValueAtTime(0.12,a.currentTime+0.05);
 g.gain.exponentialRampToValueAtTime(0.0001,a.currentTime+0.9);
 o.connect(g);g.connect(a.destination);
 o.start();o.stop(a.currentTime+1);
}
document.getElementById('train-go').onclick=function(){
 x=-420;run=true;msg.textContent='Chugging along with warm bread.';whistle();
};
document.getElementById('train-whistle').onclick=function(){whistle();};
function loaf(lx,ly){
 c.fillStyle='#c9944f';
 c.beginPath();c.ellipse(lx,ly,14,9,0,Math.PI,0);c.lineTo(lx+14,ly+3);c.lineTo(lx-14,ly+3);c.closePath();c.fill();
}
function car(cx){
 c.fillStyle='#5a3a2a';c.fillRect(cx,90,70,26);
 c.fillStyle='#333';
 c.beginPath();c.arc(cx+14,120,8,0,6.283);c.fill();
 c.beginPath();c.arc(cx+56,120,8,0,6.283);c.fill();
 loaf(cx+22,88);loaf(cx+48,88);
}
function engine(ex,t){
 c.fillStyle='#2b2f3a';c.fillRect(ex,70,80,46);
 c.fillRect(ex+60,52,16,22);
 c.fillStyle='#8a2c2c';c.fillRect(ex+4,62,40,8);
 c.fillStyle='#333';
 var i,sp=Math.sin(t/90)*3;
 for(i=0;i<3;i++){c.beginPath();c.arc(ex+16+i*24,120,9,0,6.283);c.fill();}
 c.strokeStyle='#999';c.lineWidth=3;
 c.beginPath();c.moveTo(ex+16+sp,120);c.lineTo(ex+64+sp,120);c.stroke();
}
function frame(t){
 c.fillStyle='#101840';c.fillRect(0,0,W,H);
 c.fillStyle='#1f2a60';c.fillRect(0,128,W,22);
 c.strokeStyle='#8a8fb8';c.lineWidth=2;
 var k;
 for(k=0;k<W;k+=24){c.beginPath();c.moveTo(k,128);c.lineTo(k+10,128);c.stroke();}
 if(run){
  x+=2.4;
  if(Math.random()<0.4){steam.push({x:x+68,y:50,life:1});}
  if(x>W+20){run=false;msg.textContent='Delivered. Dogs wait by the door.';}
 }
 engine(x,t);
 car(x-80);car(x-160);car(x-240);
 var s;
 for(s=steam.length-1;s>=0;s--){
  var p=steam[s];p.life-=0.015;p.y-=0.8;p.x-=0.8;
  if(p.life<=0){steam.splice(s,1);continue;}
  c.fillStyle='rgba(230,230,240,'+(p.life*0.5)+')';
  c.beginPath();c.arc(p.x,p.y,6+(1-p.life)*8,0,6.283);c.fill();
 }
 requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
})();
