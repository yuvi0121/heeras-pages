(function(){
'use strict';
// Sniff patrol card for dog-nose-blues-sky.
// Self-contained: builds its own card and canvas, needs no other file.
// Police dogs are trained to find people, drugs or explosives by scent (check).
// Here: a dog officer sniffs along clue spots; a hidden culprit is found by following
// the strongest scent. Each sniff plays a blues-ladder note; closer = higher note.
// The case, the culprit and the clues are all invented.
var freqs=[220.00,261.63,293.66,311.13,329.63,392.00];
var card=document.createElement('section');
card.className='facts patrol';
card.innerHTML='<h2>Sniff patrol</h2>'+
'<p>A police dog follows scent to find a hidden culprit. Tap spots on the map to sniff them. The closer you are, the higher the note and the brighter the scent cloud.</p>'+
'<canvas id="polc" width="640" height="320" style="width:100%;height:auto;background:#101a2c;border-radius:10px;touch-action:manipulation"></canvas>'+
'<div class="controls"><button id="polnew">New case</button><button id="polhint">Whistle for a hint</button></div>'+
'<p id="pols" style="color:#f3c969;min-height:1.4em">Tap the map to sniff.</p>'+
'<ul><li>Police dogs are used to track people and detect drugs or explosives (check).</li>'+
'<li>A dog can follow a trail of skin cells and odour on the ground (check).</li>'+
'<li>The map, the culprit and the clue notes here are invented, not a real case (check).</li></ul>';
var main=document.querySelector('main')||document.body;
main.appendChild(card);
var c=document.getElementById('polc');
var ctx=c.getContext('2d');
var W=c.width,H=c.height;
var audio=null;
var culprit,sniffs=[],found=false,tries=0,hintT=0;
function getAudio(){
  if(!audio){var AC=window.AudioContext||window.webkitAudioContext;if(AC){audio=new AC();}}
  return audio;
}
function say(t){document.getElementById('pols').textContent=t;}
function note(i,len){
  var a=getAudio();if(!a){return;}
  var t0=a.currentTime;
  var o=a.createOscillator(),g=a.createGain();
  o.type='triangle';o.frequency.value=freqs[Math.max(0,Math.min(5,i))];
  g.gain.setValueAtTime(0.0001,t0);
  g.gain.exponentialRampToValueAtTime(0.16,t0+0.02);
  g.gain.exponentialRampToValueAtTime(0.0001,t0+len);
  o.connect(g);g.connect(a.destination);
  o.start(t0);o.stop(t0+len+0.05);
}
function siren(){
  var a=getAudio();if(!a){return;}
  var t0=a.currentTime;
  var o=a.createOscillator(),g=a.createGain();
  o.type='sawtooth';
  o.frequency.setValueAtTime(440,t0);
  o.frequency.linearRampToValueAtTime(660,t0+0.25);
  o.frequency.linearRampToValueAtTime(440,t0+0.5);
  g.gain.setValueAtTime(0.0001,t0);
  g.gain.exponentialRampToValueAtTime(0.08,t0+0.05);
  g.gain.exponentialRampToValueAtTime(0.0001,t0+0.6);
  o.connect(g);g.connect(a.destination);
  o.start(t0);o.stop(t0+0.65);
}
function newCase(){
  culprit={x:60+Math.random()*(W-120),y:50+Math.random()*(H-100)};
  sniffs=[];found=false;tries=0;hintT=0;
  say('New case. A culprit is hiding. Tap to sniff.');
}
c.addEventListener('click',function(e){
  if(found){return;}
  var r=c.getBoundingClientRect();
  var x=(e.clientX-r.left)*W/r.width,y=(e.clientY-r.top)*H/r.height;
  var d=Math.hypot(culprit.x-x,culprit.y-y);
  tries++;
  var maxd=Math.hypot(W,H);
  var near=1-Math.min(1,d/(maxd*0.6));
  var idx=Math.floor(near*5.99);
  sniffs.push({x:x,y:y,near:near,age:0});
  if(sniffs.length>14){sniffs.shift();}
  if(d<30){
    found=true;siren();note(5,0.9);
    say('Caught! The culprit was found in '+tries+' sniffs. Good dog.');
  }else{
    note(idx,0.35);
    var word=near>0.75?'Very warm':near>0.5?'Warm':near>0.3?'Cool':'Cold';
    say(word+'. Sniff '+tries+'.');
  }
});
document.getElementById('polnew').addEventListener('click',newCase);
document.getElementById('polhint').addEventListener('click',function(){
  if(found){return;}
  hintT=90;
  note(0,0.5);
  say('The dog pricks up an ear: watch the faint arrow.');
});
function frame(){
  ctx.clearRect(0,0,W,H);
  // street grid
  ctx.strokeStyle='rgba(170,180,224,0.12)';ctx.lineWidth=1;
  var k;
  for(k=40;k<W;k+=80){ctx.beginPath();ctx.moveTo(k,0);ctx.lineTo(k,H);ctx.stroke();}
  for(k=40;k<H;k+=80){ctx.beginPath();ctx.moveTo(0,k);ctx.lineTo(W,k);ctx.stroke();}
  // sniff clouds
  sniffs.forEach(function(s){
    s.age++;
    var rad=12+s.near*34;
    var al=0.12+s.near*0.4;
    ctx.fillStyle='rgba(160,220,200,'+al+')';
    ctx.beginPath();ctx.arc(s.x,s.y,rad,0,6.283);ctx.fill();
    ctx.fillStyle='#cfd6ff';ctx.beginPath();ctx.arc(s.x,s.y,3,0,6.283);ctx.fill();
  });
  // hint arrow from last sniff toward culprit
  if(hintT>0&&!found&&sniffs.length){
    hintT--;
    var s=sniffs[sniffs.length-1];
    var a=Math.atan2(culprit.y-s.y,culprit.x-s.x);
    ctx.strokeStyle='rgba(243,201,105,'+(hintT/90)+')';ctx.lineWidth=3;
    ctx.beginPath();ctx.moveTo(s.x,s.y);
    ctx.lineTo(s.x+Math.cos(a)*50,s.y+Math.sin(a)*50);ctx.stroke();
  }
  // culprit when found
  if(found){
    ctx.fillStyle='#f3c969';
    ctx.beginPath();ctx.arc(culprit.x,culprit.y,12,0,6.283);ctx.fill();
    ctx.fillStyle='#101a2c';ctx.font='12px sans-serif';
    ctx.fillText('!',culprit.x-3,culprit.y+4);
  }
  // flashing blue-red light bar in the corner
  var ph=Math.floor(Date.now()/300)%2;
  ctx.fillStyle=ph?'rgba(220,60,60,0.9)':'rgba(70,110,230,0.9)';
  ctx.fillRect(W-50,10,18,8);
  ctx.fillStyle=ph?'rgba(70,110,230,0.9)':'rgba(220,60,60,0.9)';
  ctx.fillRect(W-30,10,18,8);
  requestAnimationFrame(frame);
}
newCase();
requestAnimationFrame(frame);
})();
