(function(){
'use strict';
// Chuff-count card for dog-nose-blues-sky.
// Self-contained: builds its own card and canvas, needs no other file.
// A dog sniffs in short chuffs. Here the chuffs are lined up on a
// twelve-bar grid: four chuffs per bar, one beat each. You tap the
// chuff pads to switch chuffs on or off, then press Play to hear them
// go round the twelve bars, with each bar's chord root under the chuffs.
var roots={I:110.00,IV:146.83,V:164.81}; // A, D, E bass roots (check)
var bars=['I','I','I','I','IV','IV','I','I','V','IV','I','V'];
var ladder=[220.00,261.63,293.66,311.13,329.63,392.00]; // A C D Eb E G
var COLS=16,ROWS=3,N=48;
var on=[],i;
for(i=0;i<N;i++){on.push(false);}
// a starting pattern: a chuff on beat 1 of every bar
for(i=0;i<12;i++){on[i*4]=true;}
var card=document.createElement('section');
card.className='facts chuffcount';
card.innerHTML='<h2>Count the chuffs</h2>'+
'<p>A dog sniffs in quick little chuffs. Here every bar of the twelve-bar blues has four beats, so four chances to chuff. Tap a pad to switch a chuff on or off, then press Play.</p>'+
'<canvas id="ccc" width="640" height="250" style="width:100%;height:auto;background:#101840;border-radius:10px;touch-action:manipulation"></canvas>'+
'<div class="controls"><label>Tempo <input id="cctempo" type="range" min="60" max="160" value="100"></label>'+
'<button id="ccplay">Play</button>'+
'<button id="ccclear">Clear chuffs</button></div>'+
'<p id="ccs" style="color:#f3c969;min-height:1.4em">Tap pads to add chuffs.</p>'+
'<ul><li>Dogs sniff in rapid short breaths, sometimes several per second (check).</li>'+
'<li>A twelve-bar blues has twelve bars, usually four beats each (check).</li>'+
'<li>Each chuff here sings a note from the blues ladder, picked by its place in the bar (my own mapping).</li>'+
'<li>The low note under each bar is the chord root: A, D or E (check).</li></ul>';
var main=document.querySelector('main')||document.body;
main.appendChild(card);
var c=document.getElementById('ccc');
var ctx=c.getContext('2d');
var W=c.width,H=c.height;
var audio=null,playing=false,timer=null,cur=-1;
var glow=[];
for(i=0;i<N;i++){glow.push(0);}
function getAudio(){
  if(!audio){var AC=window.AudioContext||window.webkitAudioContext;if(AC){audio=new AC();}}
  return audio;
}
function say(t){document.getElementById('ccs').textContent=t;}
function pad(n){
  var row=Math.floor(n/COLS),col=n%COLS;
  var gx=Math.floor(col/4); // which bar within the row
  return {x:14+col*38+gx*8,y:24+row*72,w:34,h:56};
}
function tone(f,len,vol,type){
  var a=getAudio();if(!a){return;}
  var t0=a.currentTime;
  var o=a.createOscillator(),g=a.createGain();
  o.type=type||'triangle';o.frequency.value=f;
  g.gain.setValueAtTime(0.0001,t0);
  g.gain.exponentialRampToValueAtTime(vol,t0+0.01);
  g.gain.exponentialRampToValueAtTime(0.0001,t0+len);
  o.connect(g);g.connect(a.destination);
  o.start(t0);o.stop(t0+len+0.05);
}
function chuff(n){
  var beat=n%4,bar=Math.floor(n/4);
  // chuff = short noisy-ish blip from a ladder note
  var idx=(beat*2+(bar%3))%ladder.length;
  tone(ladder[idx],0.12,0.16,'square');
  glow[n]=1;
}
function count(){
  var k,t=0;
  for(k=0;k<N;k++){if(on[k]){t++;}}
  return t;
}
function stepTo(n){
  cur=n;
  var beat=n%4,bar=Math.floor(n/4);
  if(beat===0){tone(roots[bars[bar]],0.7,0.12,'sine');}
  if(on[n]){chuff(n);}
  say('Bar '+(bar+1)+' ('+bars[bar]+'), beat '+(beat+1)+(on[n]?': chuff!':'.'));
}
c.addEventListener('click',function(e){
  var r=c.getBoundingClientRect();
  var x=(e.clientX-r.left)*W/r.width,y=(e.clientY-r.top)*H/r.height;
  var n;
  for(n=0;n<N;n++){
    var p=pad(n);
    if(x>=p.x&&x<=p.x+p.w&&y>=p.y&&y<=p.y+p.h){
      on[n]=!on[n];
      if(on[n]){chuff(n);}
      say(count()+' chuff'+(count()===1?'':'s')+' switched on.');
      return;
    }
  }
});
document.getElementById('ccplay').addEventListener('click',function(){
  var btn=this;
  if(playing){
    clearInterval(timer);playing=false;cur=-1;btn.textContent='Play';say('Stopped.');return;
  }
  playing=true;btn.textContent='Stop';
  var step=0;
  var bpm=Number(document.getElementById('cctempo').value);
  var ms=60000/bpm;
  stepTo(0);
  timer=setInterval(function(){
    step++;
    if(step>=N){
      clearInterval(timer);playing=false;cur=-1;btn.textContent='Play';
      say('One full round of twelve bars, '+count()+' chuffs.');
      return;
    }
    stepTo(step);
  },ms);
});
document.getElementById('ccclear').addEventListener('click',function(){
  var k;
  for(k=0;k<N;k++){on[k]=false;}
  say('All chuffs cleared.');
});
function frame(){
  ctx.clearRect(0,0,W,H);
  var n;
  for(n=0;n<N;n++){
    var p=pad(n);
    glow[n]*=0.92;
    var bar=Math.floor(n/4);
    // bar label above the first pad of each bar
    if(n%4===0){
      ctx.fillStyle='#aab4e0';ctx.font='11px sans-serif';
      ctx.fillText((bar+1)+' '+bars[bar],p.x,p.y-8);
    }
    if(on[n]){
      ctx.fillStyle='rgba(243,201,105,'+(0.45+glow[n]*0.5)+')';
    }else{
      ctx.fillStyle='rgba(120,140,220,0.12)';
    }
    ctx.fillRect(p.x,p.y,p.w,p.h);
    ctx.strokeStyle=(n===cur)?'#7fe3a8':'rgba(170,180,224,0.35)';
    ctx.lineWidth=(n===cur)?3:1;
    ctx.strokeRect(p.x,p.y,p.w,p.h);
    if(on[n]){
      ctx.fillStyle='#2a2a33';
      ctx.beginPath();ctx.arc(p.x+p.w/2,p.y+p.h/2,6+glow[n]*4,0,6.283);ctx.fill();
    }
  }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
})();
