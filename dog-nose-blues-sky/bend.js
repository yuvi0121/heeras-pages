(function(){
'use strict';
// Bend-the-blue-note card for dog-nose-blues-sky.
// Self-contained: builds its own card and canvas, needs no other file.
// A slider sets how far the Eb star is bent up toward E (a semitone is
// the gap between them). Hold the star, or press the button, to hear it.
var fromF=311.13; // Eb (check)
var toF=329.63;   // E (check)
var card=document.createElement('section');
card.className='facts bend';
card.innerHTML='<h2>Bend the blue note</h2>'+
'<p>Blues players often bend a note, sliding the pitch up a little instead of jumping. Here the E-flat star slides up toward E. Drag the slider to set how far, then press Bend.</p>'+
'<canvas id="bendc" width="640" height="220" style="width:100%;height:auto;background:#101840;border-radius:10px;touch-action:manipulation"></canvas>'+
'<div class="controls"><label>Bend amount <input id="bendamt" type="range" min="0" max="100" value="50"></label>'+
'<button id="bendgo">Bend</button>'+
'<button id="bendhold">Play flat Eb</button></div>'+
'<p id="bends" style="color:#f3c969;min-height:1.4em">Set the slider, then press Bend.</p>'+
'<ul><li>A bend raises a note smoothly instead of stepping (check).</li>'+
'<li>Bends are very common in blues guitar and singing (check).</li>'+
'<li>Players often bend by less than a full tone, so the pitch lands between notes (check).</li>'+
'<li>A dog hearing a bend is a fun idea, but how dogs hear pitch is something I have not verified (check).</li></ul>';
var main=document.querySelector('main')||document.body;
main.appendChild(card);
var c=document.getElementById('bendc');
var ctx=c.getContext('2d');
var W=c.width,H=c.height;
var amt=document.getElementById('bendamt');
var audio=null;
var prog=0;      // 0..1 how far along the visible bend is
var target=0.5;  // slider fraction
var bending=false;
var trail=[];
function getAudio(){
  if(!audio){var AC=window.AudioContext||window.webkitAudioContext;if(AC){audio=new AC();}}
  return audio;
}
function say(t){document.getElementById('bends').textContent=t;}
function freqAt(frac){
  // ratio-based glide between the two notes, so it sounds even
  return fromF*Math.pow(toF/fromF,frac);
}
function playFlat(){
  var a=getAudio();if(!a){return;}
  var t0=a.currentTime;
  var o=a.createOscillator(),g=a.createGain();
  o.type='sine';o.frequency.value=fromF;
  g.gain.setValueAtTime(0.0001,t0);
  g.gain.exponentialRampToValueAtTime(0.22,t0+0.03);
  g.gain.exponentialRampToValueAtTime(0.0001,t0+1.1);
  o.connect(g);g.connect(a.destination);
  o.start(t0);o.stop(t0+1.15);
  prog=0;trail=[];
  say('Flat E-flat, no bend.');
}
function playBend(){
  var a=getAudio();if(!a){return;}
  target=Number(amt.value)/100;
  var t0=a.currentTime;
  var o=a.createOscillator(),g=a.createGain();
  o.type='sine';
  o.frequency.setValueAtTime(fromF,t0);
  o.frequency.setValueAtTime(fromF,t0+0.25);
  o.frequency.exponentialRampToValueAtTime(freqAt(target)||fromF,t0+1.0);
  g.gain.setValueAtTime(0.0001,t0);
  g.gain.exponentialRampToValueAtTime(0.22,t0+0.03);
  g.gain.setValueAtTime(0.22,t0+1.0);
  g.gain.exponentialRampToValueAtTime(0.0001,t0+1.5);
  o.connect(g);g.connect(a.destination);
  o.start(t0);o.stop(t0+1.55);
  bending=true;prog=0;trail=[];
  var pct=Math.round(target*100);
  if(pct===0){say('No bend at all, just E-flat.');}
  else if(pct>=100){say('Full bend: all the way up to E.');}
  else{say('Bent about '+pct+'% of the way from E-flat toward E.');}
}
document.getElementById('bendgo').addEventListener('click',playBend);
document.getElementById('bendhold').addEventListener('click',playFlat);
amt.addEventListener('input',function(){
  target=Number(amt.value)/100;
  if(!bending){prog=0;}
});
var startMs=0;
function frame(t){
  ctx.clearRect(0,0,W,H);
  var x0=110,x1=W-110;
  var yLow=170,yHigh=50;
  // the two rails: Eb below, E above
  ctx.strokeStyle='rgba(170,180,224,0.35)';ctx.lineWidth=1;
  ctx.beginPath();ctx.moveTo(60,yLow);ctx.lineTo(W-60,yLow);ctx.stroke();
  ctx.beginPath();ctx.moveTo(60,yHigh);ctx.lineTo(W-60,yHigh);ctx.stroke();
  ctx.fillStyle='#aab4e0';ctx.font='13px sans-serif';
  ctx.fillText('Eb',20,yLow+4);
  ctx.fillText('E',28,yHigh+4);
  // a faint marker where the slider will stop
  var yTarget=yLow-(yLow-yHigh)*(Number(amt.value)/100);
  ctx.strokeStyle='rgba(243,201,105,0.35)';ctx.setLineDash([5,5]);
  ctx.beginPath();ctx.moveTo(x0,yTarget);ctx.lineTo(x1,yTarget);ctx.stroke();
  ctx.setLineDash([]);
  // animate the bend along the track
  if(bending){
    if(!startMs){startMs=t;}
    var el=(t-startMs)/1000;
    if(el<0.25){prog=0;}
    else if(el<1.0){prog=((el-0.25)/0.75)*target;}
    else{prog=target;}
    if(el>1.6){bending=false;startMs=0;}
  }else{startMs=0;}
  var sx=x0+(x1-x0)*Math.min(1,(bending?(t-(startMs||t))/1500:1));
  var sy=yLow-(yLow-yHigh)*prog;
  var px=bending?x0+(x1-x0)*Math.min(1,((t-startMs)/1000)/1.5):x0;
  trail.push({x:px,y:sy});
  if(trail.length>200){trail.shift();}
  if(trail.length>1){
    ctx.strokeStyle='rgba(160,220,200,0.8)';ctx.lineWidth=3;
    ctx.beginPath();
    trail.forEach(function(p,i){if(i===0){ctx.moveTo(p.x,p.y);}else{ctx.lineTo(p.x,p.y);}});
    ctx.stroke();
  }
  // the star itself
  ctx.fillStyle='rgba(243,201,105,'+(0.6+prog*0.4)+')';
  ctx.beginPath();ctx.arc(px,sy,10+prog*4,0,6.283);ctx.fill();
  ctx.fillStyle='#cfd6ff';ctx.font='14px sans-serif';
  ctx.fillText(prog<0.5?'Eb':'toward E',px-14,sy+30);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
})();
