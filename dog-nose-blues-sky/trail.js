(function(){
'use strict';
// Scent-trail replay card for dog-nose-blues-sky.
// Self-contained: builds its own card. Tap stars to lay a trail, then
// the dog follows the trail back and plays it as a tune.
var names=['A','C','D','Eb','E','G'];
var freqs=[220,261.63,293.66,311.13,329.63,392];
var card=document.createElement('section');
card.className='facts trail';
card.innerHTML='<h2>Lay a scent trail</h2>'+
'<p>Tap stars to lay a trail, up to eight steps. Then let the dog follow the trail and play it back as a tune.</p>'+
'<canvas id="trailc" width="640" height="260" style="width:100%;height:auto;background:#101840;border-radius:10px;touch-action:manipulation"></canvas>'+
'<div class="controls"><button id="trailgo">Follow the trail</button>'+
'<button id="trailundo">Undo last</button>'+
'<button id="trailclr">Clear trail</button></div>'+
'<p id="trails" style="color:#f3c969;min-height:1.4em">Tap a star to start your trail.</p>'+
'<ul><li>Dogs are often said to follow a trail by sniffing along the ground (check).</li>'+
'<li>A short repeated pattern of notes is called a riff in blues (check).</li>'+
'<li>Your trail here is just your own little riff, there is no right answer.</li></ul>';
var main=document.querySelector('main')||document.body;
main.appendChild(card);
var c=document.getElementById('trailc');
var ctx=c.getContext('2d');
var W=c.width,H=c.height;
var stars=[];
var i;
for(i=0;i<6;i++){stars.push({x:60+i*104,y:210-i*30,lit:0});}
var trail=[];
var audio=null;
var playing=false;
var dog=null; // {seg, t}
var timers=[];
function getAudio(){
  if(!audio){var AC=window.AudioContext||window.webkitAudioContext;if(AC){audio=new AC();}}
  return audio;
}
function tone(f,when,len){
  var a=getAudio();if(!a){return;}
  var t0=a.currentTime+(when||0);
  var o=a.createOscillator(),g=a.createGain();
  o.type='sine';o.frequency.value=f;
  g.gain.setValueAtTime(0.0001,t0);
  g.gain.exponentialRampToValueAtTime(0.22,t0+0.03);
  g.gain.exponentialRampToValueAtTime(0.0001,t0+(len||0.6));
  o.connect(g);g.connect(a.destination);
  o.start(t0);o.stop(t0+(len||0.6)+0.05);
}
function say(t){document.getElementById('trails').textContent=t;}
function stopPlay(){
  timers.forEach(function(t){clearTimeout(t);});
  timers=[];playing=false;dog=null;
  document.getElementById('trailgo').textContent='Follow the trail';
}
c.addEventListener('click',function(e){
  if(playing){return;}
  var r=c.getBoundingClientRect();
  var x=(e.clientX-r.left)*W/r.width,y=(e.clientY-r.top)*H/r.height;
  var best=-1,bd=1e9,j;
  for(j=0;j<stars.length;j++){
    var d=Math.hypot(stars[j].x-x,stars[j].y-y);
    if(d<bd){bd=d;best=j;}
  }
  if(bd<40){
    if(trail.length>=8){say('Trail is full (eight steps). Undo or clear to change it.');return;}
    trail.push(best);
    stars[best].lit=1;
    tone(freqs[best],0,0.6);
    say('Step '+trail.length+': '+names[best]+'.');
  }
});
document.getElementById('trailundo').addEventListener('click',function(){
  if(playing){return;}
  if(trail.length){trail.pop();say(trail.length?'Took off the last step.':'Trail is empty.');}
});
document.getElementById('trailclr').addEventListener('click',function(){
  stopPlay();trail=[];say('Trail cleared.');
});
document.getElementById('trailgo').addEventListener('click',function(){
  if(playing){stopPlay();say('Stopped.');return;}
  if(trail.length<2){say('Lay at least two steps first.');return;}
  playing=true;
  document.getElementById('trailgo').textContent='Stop';
  var step=480;
  trail.forEach(function(idx,k){
    timers.push(setTimeout(function(){
      tone(freqs[idx],0,0.55);
      stars[idx].lit=1;
      dog={seg:k,t:0,from:k>0?trail[k-1]:idx,to:idx};
      say('The dog is at '+names[idx]+'.');
    },k*step));
  });
  timers.push(setTimeout(function(){
    stopPlay();say('The dog reached the end of your trail.');
  },trail.length*step+400));
});
var dogPos={x:stars[0].x,y:stars[0].y};
function frame(){
  ctx.clearRect(0,0,W,H);
  // faint ladder line
  ctx.strokeStyle='rgba(170,180,224,0.15)';ctx.lineWidth=1;
  ctx.beginPath();
  stars.forEach(function(s,k){if(k===0){ctx.moveTo(s.x,s.y);}else{ctx.lineTo(s.x,s.y);}});
  ctx.stroke();
  // the trail as a thread
  if(trail.length>1){
    ctx.strokeStyle='rgba(160,220,200,0.8)';ctx.lineWidth=3;
    ctx.beginPath();
    trail.forEach(function(idx,k){
      var s=stars[idx];
      if(k===0){ctx.moveTo(s.x,s.y);}else{ctx.lineTo(s.x,s.y);}
    });
    ctx.stroke();
  }
  // small step numbers
  ctx.fillStyle='#cfd6ff';ctx.font='11px sans-serif';
  trail.forEach(function(idx,k){
    var s=stars[idx];
    ctx.fillText(String(k+1),s.x+12,s.y-12-((k%2)*10));
  });
  stars.forEach(function(s,k){
    s.lit*=0.96;
    ctx.fillStyle='rgba(243,201,105,'+(0.4+s.lit*0.6)+')';
    ctx.beginPath();ctx.arc(s.x,s.y,10+s.lit*6,0,6.283);ctx.fill();
    ctx.fillStyle='#cfd6ff';ctx.font='14px sans-serif';
    ctx.fillText(names[k],s.x-6,s.y+30);
  });
  // the dog nose follows the trail
  if(dog){
    var tx=stars[dog.to].x,ty=stars[dog.to].y;
    dogPos.x+=(tx-dogPos.x)*0.12;
    dogPos.y+=(ty-dogPos.y)*0.12;
  }else if(trail.length){
    var last=stars[trail[trail.length-1]];
    dogPos.x+=(last.x-dogPos.x)*0.08;
    dogPos.y+=(last.y-dogPos.y)*0.08;
  }
  ctx.fillStyle='#2a2a33';
  ctx.beginPath();ctx.ellipse(dogPos.x,dogPos.y-22,14,10,0,0,6.283);ctx.fill();
  ctx.fillStyle='#000';
  ctx.beginPath();ctx.ellipse(dogPos.x-4,dogPos.y-23,2.5,3.2,0,0,6.283);ctx.fill();
  ctx.beginPath();ctx.ellipse(dogPos.x+4,dogPos.y-23,2.5,3.2,0,0,6.283);ctx.fill();
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
})();
