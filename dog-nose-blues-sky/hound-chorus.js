(function(){
'use strict';
// Hound chorus card for dog-nose-blues-sky.
// Self-contained: builds its own card and canvas, needs no other file.
// Inspired by scent hounds like the Anglo-Francais breeds (check).
// Idea: a pack of hounds, each baying one note of a C major scale step,
// so the pack together sounds a chord. Tap a hound to hear it bay;
// press 'Pack bays' to sound C, E, G together, or 'Round' to sing the
// C major scale one hound after another.
var hounds=[
  {n:'C',f:261.63,x:80},
  {n:'D',f:293.66,x:160},
  {n:'E',f:329.63,x:240},
  {n:'F',f:349.23,x:320},
  {n:'G',f:392.00,x:400},
  {n:'A',f:440.00,x:480},
  {n:'B',f:493.88,x:560}
];
var card=document.createElement('section');
card.className='facts hounds';
card.innerHTML='<h2>Hound chorus</h2>'+
'<p>Seven hounds sit in a row, one for each note of the C major scale (C D E F G A B). Tap a hound to hear it bay. Press Pack bays to hear C, E and G together as a chord, or Round to hear the scale climb.</p>'+
'<canvas id="houndc" width="640" height="220" style="width:100%;height:auto;background:#101840;border-radius:10px;touch-action:manipulation"></canvas>'+
'<div class="controls"><button id="houndpack">Pack bays</button>'+
'<button id="houndround">Round</button>'+
'<label>Howl length <input id="houndlen" type="range" min="4" max="20" value="10"></label></div>'+
'<p id="hounds" style="color:#f3c969;min-height:1.4em">Tap a hound.</p>'+
'<ul><li>The C major scale has no sharps or flats, just the white keys on a piano (check).</li>'+
'<li>C, E and G together make a C major triad (check).</li>'+
'<li>Anglo-Francais hounds are scent hounds bred in France and Britain for hunting by nose (check).</li>'+
'<li>Hounds are often said to bay, a long deep call, when they follow a trail (check).</li>'+
'<li>The notes here are plain sine-wave tones, not real dog sounds.</li></ul>';
var main=document.querySelector('main')||document.body;
main.appendChild(card);
var c=document.getElementById('houndc');
var ctx=c.getContext('2d');
var W=c.width,H=c.height;
var audio=null;
var t0ms=0;
function getAudio(){
  if(!audio){var AC=window.AudioContext||window.webkitAudioContext;if(AC){audio=new AC();}}
  return audio;
}
function say(t){document.getElementById('hounds').textContent=t;}
function bay(h,when){
  var a=getAudio();if(!a){return;}
  var len=Number(document.getElementById('houndlen').value)/10;
  var t0=a.currentTime+(when||0);
  var o=a.createOscillator(),g=a.createGain();
  o.type='sine';
  // a baying call starts a bit low and swoops up to the note
  o.frequency.setValueAtTime(h.f*0.85,t0);
  o.frequency.exponentialRampToValueAtTime(h.f,t0+0.15);
  o.frequency.setValueAtTime(h.f,t0+len*0.7);
  o.frequency.exponentialRampToValueAtTime(h.f*0.95,t0+len);
  g.gain.setValueAtTime(0.0001,t0);
  g.gain.exponentialRampToValueAtTime(0.2,t0+0.08);
  g.gain.setValueAtTime(0.2,t0+len*0.6);
  g.gain.exponentialRampToValueAtTime(0.0001,t0+len);
  o.connect(g);g.connect(a.destination);
  o.start(t0);o.stop(t0+len+0.05);
  setTimeout(function(){h.bay=1;},(when||0)*1000);
}
hounds.forEach(function(h){h.bay=0;});
c.addEventListener('click',function(e){
  var r=c.getBoundingClientRect();
  var x=(e.clientX-r.left)*W/r.width;
  var j;
  for(j=0;j<hounds.length;j++){
    if(Math.abs(hounds[j].x-x)<38){
      bay(hounds[j]);
      say('Hound '+hounds[j].n+' bays.');
      return;
    }
  }
});
document.getElementById('houndpack').addEventListener('click',function(){
  [0,2,4].forEach(function(i){bay(hounds[i]);});
  say('C, E and G together: a C major chord.');
});
document.getElementById('houndround').addEventListener('click',function(){
  hounds.forEach(function(h,i){bay(h,i*0.5);});
  say('Round: the scale climbs one hound at a time.');
});
function frame(){
  ctx.clearRect(0,0,W,H);
  // ground line
  ctx.strokeStyle='rgba(170,180,224,0.35)';ctx.lineWidth=1;
  ctx.beginPath();ctx.moveTo(30,170);ctx.lineTo(W-30,170);ctx.stroke();
  hounds.forEach(function(h){
    h.bay*=0.96;
    var b=h.bay;
    // body
    ctx.fillStyle='#c9a36a';
    ctx.beginPath();ctx.ellipse(h.x,150,22,14,0,0,6.283);ctx.fill();
    // head, lifted when baying
    var hy=130-b*16,hx=h.x+16+b*4;
    ctx.beginPath();ctx.arc(hx,hy,11,0,6.283);ctx.fill();
    // snout pointing up toward sky when baying
    ctx.beginPath();
    ctx.moveTo(hx+4,hy-2);
    ctx.lineTo(hx+16+b*4,hy-6-b*12);
    ctx.lineTo(hx+16+b*4,hy+2-b*12);
    ctx.lineTo(hx+4,hy+6);
    ctx.closePath();ctx.fill();
    // long ear
    ctx.fillStyle='#8b6a3d';
    ctx.beginPath();ctx.ellipse(hx-6,hy+8,5,12,0.2,0,6.283);ctx.fill();
    // note rings when baying
    if(b>0.05){
      ctx.strokeStyle='rgba(243,201,105,'+(b*0.8)+')';ctx.lineWidth=2;
      ctx.beginPath();ctx.arc(hx+18,hy-12-b*10,8+(1-b)*14,0,6.283);ctx.stroke();
    }
    ctx.fillStyle='#cfd6ff';ctx.font='15px sans-serif';
    ctx.fillText(h.n,h.x-5,195);
  });
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
})();
