(function(){
'use strict';
// Hidden-star sniff game for dog-nose-blues-sky.
// Self-contained: builds its own card and canvas. Needs no other file to run.
var names=['A','C','D','Eb','E','G'];
var freqs=[220,261.63,293.66,311.13,329.63,392];
var card=document.createElement('section');
card.className='facts hunt';
card.innerHTML='<h2>Sniff out the hidden star</h2>'+
'<p>One star is hiding. Tap anywhere to sniff: the closer you are, the thicker the scent and the higher the pitch. Find it!</p>'+
'<canvas id="huntc" width="640" height="260" style="width:100%;height:auto;background:#101840;border-radius:10px;touch-action:manipulation"></canvas>'+
'<p id="hunts" style="color:#f3c969;min-height:1.4em">Tap to sniff.</p>'+
'<button id="huntb">New hunt</button>'+
'<p style="font-size:.85rem;color:#aab4e0">Dogs are often said to follow scent gradients toward the source (check).</p>';
var main=document.querySelector('main')||document.body;
main.appendChild(card);
var c=document.getElementById('huntc');
var ctx=c.getContext('2d');
var W=c.width,H=c.height;
var target,tries,found,dots,audio=null;
function getAudio(){
  if(!audio){var AC=window.AudioContext||window.webkitAudioContext;if(AC){audio=new AC();}}
  return audio;
}
function blip(f,vol){
  var a=getAudio();if(!a){return;}
  var o=a.createOscillator(),g=a.createGain();
  o.type='triangle';o.frequency.value=f;
  g.gain.setValueAtTime(0.0001,a.currentTime);
  g.gain.exponentialRampToValueAtTime(vol,a.currentTime+0.02);
  g.gain.exponentialRampToValueAtTime(0.0001,a.currentTime+0.5);
  o.connect(g);g.connect(a.destination);
  o.start();o.stop(a.currentTime+0.55);
}
function reset(){
  target={x:60+Math.random()*(W-120),y:40+Math.random()*(H-80),i:Math.floor(Math.random()*6)};
  tries=0;found=false;dots=[];
  document.getElementById('hunts').textContent='Tap to sniff.';
}
c.addEventListener('click',function(e){
  if(found){return;}
  var r=c.getBoundingClientRect();
  var x=(e.clientX-r.left)*W/r.width;
  var y=(e.clientY-r.top)*H/r.height;
  var d=Math.hypot(target.x-x,target.y-y);
  tries++;
  var strength=Math.max(0,1-d/400);
  var n=Math.round(3+strength*25);
  var k;
  for(k=0;k<n;k++){dots.push({x:x+(Math.random()-0.5)*40,y:y+(Math.random()-0.5)*40,life:1,s:strength});}
  var f=220+strength*440;
  blip(f,0.1+strength*0.25);
  var st=document.getElementById('hunts');
  if(d<28){
    found=true;
    blip(freqs[target.i],0.35);
    st.textContent='Found it! Star '+names[target.i]+' in '+tries+' sniffs.';
  }else if(strength>0.7){st.textContent='Very strong scent!';}
  else if(strength>0.45){st.textContent='Getting warmer.';}
  else{st.textContent='Faint scent, try elsewhere.';}
});
document.getElementById('huntb').addEventListener('click',reset);
function frame(){
  ctx.clearRect(0,0,W,H);
  var p;
  for(p=dots.length-1;p>=0;p--){
    var q=dots[p];
    q.life-=0.01;q.y-=0.3;
    if(q.life<=0){dots.splice(p,1);continue;}
    ctx.fillStyle='rgba(160,220,200,'+(q.life*0.6)+')';
    ctx.beginPath();ctx.arc(q.x,q.y,2+q.s*3,0,6.283);ctx.fill();
  }
  if(found){
    ctx.fillStyle='#f3c969';
    ctx.beginPath();ctx.arc(target.x,target.y,10,0,6.283);ctx.fill();
    ctx.fillStyle='#cfd6ff';ctx.font='14px sans-serif';
    ctx.fillText(names[target.i],target.x-6,target.y+28);
  }
  requestAnimationFrame(frame);
}
reset();
requestAnimationFrame(frame);
})();
