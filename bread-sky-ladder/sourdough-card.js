(function(){
'use strict';
// Self-contained sourdough starter card for bread-sky-ladder.
// Appends itself to <main>. Needs no other file.
var host=document.querySelector('main');
if(!host){return;}
var sec=document.createElement('section');
sec.className='facts sourdough';
sec.innerHTML=''
+'<h2>Sourdough starter</h2>'
+'<p>Feed the jar flour and water, then watch the days go by. Bubbles rise as little stars.</p>'
+'<div class="controls">'
+'<button id="sd-feed">Feed</button>'
+'<button id="sd-day">Next day</button>'
+'<button id="sd-poke">Poke a bubble</button>'
+'</div>'
+'<canvas id="sd-cv" width="640" height="240" aria-label="A jar of sourdough starter with rising bubbles"></canvas>'
+'<p id="sd-msg">An empty jar. Feed it.</p>'
+'<p class="tiny">All of this is from memory and may be wrong. Every claim is tagged (check). Please verify with a real baker or a real book.</p>';
host.appendChild(sec);

var cv=document.getElementById('sd-cv');
var c=cv.getContext('2d');
var W=cv.width,H=cv.height;
var msg=document.getElementById('sd-msg');
var audio=null;
var day=0, fed=false, level=0.15, hunger=0, bubbles=[];

var notes=[
 'Day 0: flour and water, a flat paste (check).',
 'Day 1: maybe a few bubbles; wild yeast and bacteria are waking up (check).',
 'Day 2: smells a bit funky; that is normal early on (check).',
 'Day 3: more bubbles, it may rise and fall (check).',
 'Day 5: smells sour and pleasant, roughly ready (check).',
 'Day 7: a lively starter that doubles after a feed (check).'
];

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
  g.gain.exponentialRampToValueAtTime(0.18,a.currentTime+0.02);
  g.gain.exponentialRampToValueAtTime(0.0001,a.currentTime+(len||0.5));
  o.connect(g);g.connect(a.destination);
  o.start();o.stop(a.currentTime+(len||0.5)+0.05);
 }catch(e){}
}
var scale=[220,261.63,293.66,311.13,329.63,392];

function makeBubble(){
 var jx=W/2-70, jw=140;
 bubbles.push({x:jx+8+Math.random()*(jw-16),y:H-30,r:2+Math.random()*4,vy:0.3+Math.random()*0.6,ph:Math.random()*6.28,life:1,pop:false});
}
function setMsg(){
 var i=Math.min(day,5);
 if(day>=7){i=5;}
 else if(day>=5){i=4;}
 else if(day>=4){i=3;}
 msg.textContent=notes[Math.min(i,notes.length-1)]+(fed?'':' (hungry: feed it)');
}
document.getElementById('sd-feed').onclick=function(){
 fed=true;hunger=0;level=Math.min(0.5,level+0.2);
 tone(scale[0],0.5);
 var k;for(k=0;k<4;k++){makeBubble();}
 setMsg();
};
document.getElementById('sd-day').onclick=function(){
 day++;
 if(!fed){hunger++;level=Math.max(0.1,level-0.05);}
 else{fed=false;}
 var n=Math.min(12,day*2);
 var i;for(i=0;i<n;i++){makeBubble();}
 tone(scale[Math.min(5,day%6)],0.6);
 setMsg();
};
document.getElementById('sd-poke').onclick=function(){
 var i;
 for(i=0;i<bubbles.length;i++){
  if(!bubbles[i].pop){bubbles[i].pop=true;tone(scale[i%scale.length],0.25);break;}
 }
};
cv.addEventListener('click',function(e){
 var r=cv.getBoundingClientRect();
 var x=(e.clientX-r.left)*W/r.width,y=(e.clientY-r.top)*H/r.height;
 var i;
 for(i=0;i<bubbles.length;i++){
  var b=bubbles[i];
  if(Math.hypot(b.x-x,b.y-y)<b.r+12){b.pop=true;tone(scale[i%scale.length],0.25);return;}
 }
});

function frame(t){
 c.fillStyle='#101840';c.fillRect(0,0,W,H);
 var k;
 for(k=0;k<30;k++){
  c.fillStyle='rgba(255,255,255,'+(0.15+0.15*Math.sin(t/600+k*2))+')';
  c.fillRect((k*89)%W,(k*47)%(H-60),2,2);
 }
 var jx=W/2-70,jw=140,jy=40,jh=H-70;
 // jar
 c.strokeStyle='rgba(207,214,255,0.8)';c.lineWidth=2;
 c.strokeRect(jx,jy,jw,jh);
 // starter
 var lv=level+(fed?0.05*Math.sin(t/500):0);
 var sh=jh*lv;
 c.fillStyle=hunger>1?'#b99a6a':'#e8d3a0';
 c.fillRect(jx+2,jy+jh-sh,jw-4,sh-2);
 // rubber band marker
 c.fillStyle='rgba(243,201,105,0.6)';
 c.fillRect(jx,jy+jh-jh*0.25,jw,2);
 // bubbles
 var i;
 for(i=bubbles.length-1;i>=0;i--){
  var b=bubbles[i];
  if(b.pop){b.life-=0.08;b.r+=0.6;}
  else{b.y-=b.vy;b.x+=Math.sin(t/400+b.ph)*0.3;}
  var top=jy+jh-sh;
  if(!b.pop&&b.y<top+4){b.pop=true;}
  if(b.life<=0){bubbles.splice(i,1);continue;}
  c.strokeStyle='rgba(243,201,105,'+(b.life*0.9)+')';
  c.beginPath();c.arc(b.x,b.y,b.r,0,6.283);c.stroke();
 }
 // day label
 c.fillStyle='#cfd6ff';c.font='14px sans-serif';
 c.fillText('Day '+day,20,28);
 requestAnimationFrame(frame);
}
setMsg();
requestAnimationFrame(frame);
})();
