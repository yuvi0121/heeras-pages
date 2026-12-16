(function(){
'use strict';
// Twelve-bar blues chord grid card for dog-nose-blues-sky.
// Self-contained: builds its own card and canvas, needs no other file.
// Twelve boxes in three rows of four. Press Play to hear each bar's chord
// (I, IV, V in A) in turn; tap a box to hear just that bar.
var chordNotes={
  I:[110,138.59,164.81,196],   // A7: A, C#, E, G (check)
  IV:[146.83,185,220,261.63],  // D7: D, F#, A, C (check)
  V:[164.81,207.65,246.94,293.66] // E7: E, G#, B, D (check)
};
var bars=['I','I','I','I','IV','IV','I','I','V','IV','I','V'];
var card=document.createElement('section');
card.className='facts twelvebar';
card.innerHTML='<h2>Twelve-bar blues grid</h2>'+
'<p>Many blues songs follow a twelve-bar pattern of three chords, called I, IV and V. Press Play and a dog nose follows along the boxes. Tap any box to hear that chord alone.</p>'+
'<canvas id="tbc" width="640" height="260" style="width:100%;height:auto;background:#101840;border-radius:10px;touch-action:manipulation"></canvas>'+
'<div class="controls"><label>Tempo <input id="tbtempo" type="range" min="50" max="140" value="80"></label>'+
'<button id="tbplay">Play</button></div>'+
'<p id="tbs" style="color:#f3c969;min-height:1.4em">Tap a box or press Play.</p>'+
'<ul><li>The classic blues form is twelve bars long (check).</li>'+
'<li>The chords are usually I, IV and V of the key (check).</li>'+
'<li>Here the key is A, so I is A, IV is D, V is E, played as seventh chords (check).</li>'+
'<li>Exact chord choices vary a lot between songs; this is just one common version (check).</li></ul>';
var main=document.querySelector('main')||document.body;
main.appendChild(card);
var c=document.getElementById('tbc');
var ctx=c.getContext('2d');
var W=c.width,H=c.height;
var audio=null,cur=-1,lit=[],i;
for(i=0;i<12;i++){lit.push(0);}
var playing=false,timer=null;
function getAudio(){
  if(!audio){var AC=window.AudioContext||window.webkitAudioContext;if(AC){audio=new AC();}}
  return audio;
}
function chord(name,len){
  var a=getAudio();if(!a){return;}
  var t0=a.currentTime;
  chordNotes[name].forEach(function(f,k){
    var o=a.createOscillator(),g=a.createGain();
    o.type='triangle';o.frequency.value=f;
    g.gain.setValueAtTime(0.0001,t0);
    g.gain.exponentialRampToValueAtTime(0.09,t0+0.03);
    g.gain.exponentialRampToValueAtTime(0.0001,t0+len);
    o.connect(g);g.connect(a.destination);
    o.start(t0+k*0.01);o.stop(t0+len+0.05);
  });
}
function say(t){document.getElementById('tbs').textContent=t;}
function box(n){
  var col=n%4,row=Math.floor(n/4);
  return {x:30+col*150,y:30+row*75,w:140,h:65};
}
function hitBar(n,len){
  lit[n]=1;cur=n;
  chord(bars[n],len||1.2);
  say('Bar '+(n+1)+': chord '+bars[n]+'.');
}
c.addEventListener('click',function(e){
  var r=c.getBoundingClientRect();
  var x=(e.clientX-r.left)*W/r.width,y=(e.clientY-r.top)*H/r.height;
  var n;
  for(n=0;n<12;n++){
    var b=box(n);
    if(x>=b.x&&x<=b.x+b.w&&y>=b.y&&y<=b.y+b.h){hitBar(n,1.2);return;}
  }
});
document.getElementById('tbplay').addEventListener('click',function(){
  var btn=this;
  if(playing){
    clearInterval(timer);playing=false;btn.textContent='Play';say('Stopped.');return;
  }
  playing=true;btn.textContent='Stop';
  var step=0;
  var bpm=Number(document.getElementById('tbtempo').value);
  var ms=60000/bpm*2;
  hitBar(0,ms/1000);
  timer=setInterval(function(){
    step++;
    if(step>=12){
      clearInterval(timer);playing=false;btn.textContent='Play';
      say('That is one full round of twelve bars.');
      return;
    }
    hitBar(step,ms/1000);
  },ms);
});
function frame(){
  ctx.clearRect(0,0,W,H);
  var n;
  for(n=0;n<12;n++){
    var b=box(n);
    lit[n]*=0.97;
    var a=0.15+lit[n]*0.6;
    ctx.fillStyle='rgba(243,201,105,'+a+')';
    ctx.fillRect(b.x,b.y,b.w,b.h);
    ctx.strokeStyle=(n===cur)?'#f3c969':'rgba(170,180,224,0.4)';
    ctx.lineWidth=(n===cur)?3:1;
    ctx.strokeRect(b.x,b.y,b.w,b.h);
    ctx.fillStyle='#cfd6ff';ctx.font='22px sans-serif';
    ctx.fillText(bars[n],b.x+b.w/2-10,b.y+b.h/2+8);
    ctx.fillStyle='#aab4e0';ctx.font='11px sans-serif';
    ctx.fillText(String(n+1),b.x+6,b.y+14);
  }
  if(cur>=0){
    var cb=box(cur);
    ctx.fillStyle='#2a2a33';
    ctx.beginPath();ctx.ellipse(cb.x+cb.w-24,cb.y+cb.h-14,14,9,0,0,6.283);ctx.fill();
    ctx.fillStyle='#000';
    ctx.beginPath();ctx.arc(cb.x+cb.w-29,cb.y+cb.h-15,2.5,0,6.283);ctx.fill();
    ctx.beginPath();ctx.arc(cb.x+cb.w-19,cb.y+cb.h-15,2.5,0,6.283);ctx.fill();
  }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
})();
