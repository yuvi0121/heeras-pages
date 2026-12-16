(function(){
'use strict';
// Diminished seventh chord card for dog-nose-blues-sky.
// Four stars stacked in minor thirds; tap each, or play the chord, or
// hear it resolve. Self-contained: builds its own card.
var notes=[{n:'B',f:246.94},{n:'D',f:293.66},{n:'F',f:349.23},{n:'Ab',f:415.30}];
var card=document.createElement('section');
card.className='facts dim7';
card.innerHTML='<h2>Diminished seventh chord</h2>'+
'<p>Four stars, each a minor third (three semitones) above the last: B, D, F, A-flat. Tap a star, or play them together.</p>'+
'<canvas id="dimc" width="640" height="200" style="width:100%;height:auto;background:#101840;border-radius:10px;touch-action:manipulation"></canvas>'+
'<div class="controls"><button id="dimall">Play chord</button>'+
'<button id="dimarp">Arpeggio</button>'+
'<button id="dimres">Resolve to C</button></div>'+
'<p id="dims" style="color:#f3c969;min-height:1.4em">Tap a star.</p>'+
'<ul><li>A diminished seventh chord is built from stacked minor thirds (check).</li>'+
'<li>Its notes divide the octave into four equal steps, so the shape repeats (check).</li>'+
'<li>In classical and jazz it often leads strongly toward a nearby chord (check).</li></ul>';
var main=document.querySelector('main')||document.body;
main.appendChild(card);
var c=document.getElementById('dimc');
var ctx=c.getContext('2d');
var W=c.width,H=c.height;
var pts=notes.map(function(n,i){return {x:90+i*150,y:150-i*30,n:n.n,f:n.f,lit:0};});
var audio=null;
function getAudio(){
  if(!audio){var AC=window.AudioContext||window.webkitAudioContext;if(AC){audio=new AC();}}
  return audio;
}
function tone(f,when,len,vol){
  var a=getAudio();if(!a){return;}
  var t0=a.currentTime+(when||0);
  var o=a.createOscillator(),g=a.createGain();
  o.type='sine';o.frequency.value=f;
  g.gain.setValueAtTime(0.0001,t0);
  g.gain.exponentialRampToValueAtTime(vol||0.18,t0+0.03);
  g.gain.exponentialRampToValueAtTime(0.0001,t0+(len||0.9));
  o.connect(g);g.connect(a.destination);
  o.start(t0);o.stop(t0+(len||0.9)+0.05);
}
function light(i){pts[i].lit=1;}
function say(t){document.getElementById('dims').textContent=t;}
c.addEventListener('click',function(e){
  var r=c.getBoundingClientRect();
  var x=(e.clientX-r.left)*W/r.width,y=(e.clientY-r.top)*H/r.height;
  var j;
  for(j=0;j<pts.length;j++){
    if(Math.hypot(pts[j].x-x,pts[j].y-y)<40){
      tone(pts[j].f);light(j);say(pts[j].n+' sounds.');return;
    }
  }
});
document.getElementById('dimall').addEventListener('click',function(){
  pts.forEach(function(p,i){tone(p.f,0,1.3,0.14);light(i);});
  say('All four together, tense and unsettled.');
});
document.getElementById('dimarp').addEventListener('click',function(){
  pts.forEach(function(p,i){tone(p.f,i*0.35,0.8);setTimeout(function(){light(i);},i*350);});
  say('Climbing in minor thirds.');
});
document.getElementById('dimres').addEventListener('click',function(){
  pts.forEach(function(p,i){tone(p.f,0,1.1,0.12);light(i);});
  // one of many possible resolutions: C major triad (check)
  tone(261.63,1.2,1.4,0.15);tone(329.63,1.2,1.4,0.12);tone(392,1.2,1.4,0.12);
  say('Tension, then settling into C major (one way it can go).');
});
function frame(){
  ctx.clearRect(0,0,W,H);
  ctx.strokeStyle='rgba(243,201,105,0.5)';ctx.lineWidth=2;
  ctx.beginPath();
  pts.forEach(function(p,i){if(i===0){ctx.moveTo(p.x,p.y);}else{ctx.lineTo(p.x,p.y);}});
  ctx.stroke();
  pts.forEach(function(p,i){
    p.lit*=0.97;
    ctx.fillStyle='rgba(243,201,105,'+(0.4+p.lit*0.6)+')';
    ctx.beginPath();ctx.arc(p.x,p.y,10+p.lit*6,0,6.283);ctx.fill();
    ctx.fillStyle='#cfd6ff';ctx.font='15px sans-serif';
    ctx.fillText(p.n,p.x-8,p.y+32);
    if(i<pts.length-1){
      ctx.fillStyle='#aab4e0';ctx.font='11px sans-serif';
      ctx.fillText('+3',(p.x+pts[i+1].x)/2-8,(p.y+pts[i+1].y)/2-8);
    }
  });
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
})();
