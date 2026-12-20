(function(){
'use strict';
// Bacterivore card for dog-nose-blues-sky.
// Self-contained: builds its own card and canvas, needs no other file.
// A bacterivore is a tiny creature that eats bacteria (check).
// Here: a dish of glowing bacteria dots. Tap to drop a few bacteria,
// and little grazers (invented shapes, not a real species) swim and eat them.
// Each bacterium eaten sings a blues-ladder note.
var freqs=[220.00,261.63,293.66,311.13,329.63,392.00];
var names=['A','C','D','Eb','E','G'];
var card=document.createElement('section');
card.className='facts bacterivore';
card.innerHTML='<h2>Bacterivore dish</h2>'+
'<p>A bacterivore is a creature that eats bacteria. Tap the dish to scatter some bacteria, then watch the grazers chase them. Every bite sings a note from the ladder.</p>'+
'<canvas id="bacc" width="640" height="300" style="width:100%;height:auto;background:#0d1a2e;border-radius:10px;touch-action:manipulation"></canvas>'+
'<div class="controls"><label>Grazers <input id="bacn" type="range" min="1" max="6" value="3"></label>'+
'<button id="bacfeed">Feed the dish</button>'+
'<button id="bacclear">Clear</button></div>'+
'<p id="bacs" style="color:#f3c969;min-height:1.4em">Tap the dish to add bacteria.</p>'+
'<ul><li>Bacterivores include some amoebae, ciliates and nematodes (check).</li>'+
'<li>Some filter feeders such as certain protists sweep bacteria in with beating hairs (check).</li>'+
'<li>Soil and water bacterivores help recycle nutrients (check).</li>'+
'<li>The grazer shapes and speeds here are my invention, not real organisms (check).</li></ul>';
var main=document.querySelector('main')||document.body;
main.appendChild(card);
var c=document.getElementById('bacc');
var ctx=c.getContext('2d');
var W=c.width,H=c.height;
var audio=null;
var bugs=[],grazers=[],eaten=0;
function getAudio(){
  if(!audio){var AC=window.AudioContext||window.webkitAudioContext;if(AC){audio=new AC();}}
  return audio;
}
function say(t){document.getElementById('bacs').textContent=t;}
function blip(i){
  var a=getAudio();if(!a){return;}
  var t0=a.currentTime;
  var o=a.createOscillator(),g=a.createGain();
  o.type='triangle';o.frequency.value=freqs[i%freqs.length];
  g.gain.setValueAtTime(0.0001,t0);
  g.gain.exponentialRampToValueAtTime(0.14,t0+0.02);
  g.gain.exponentialRampToValueAtTime(0.0001,t0+0.5);
  o.connect(g);g.connect(a.destination);
  o.start(t0);o.stop(t0+0.55);
}
function addBugs(x,y,n){
  var k;
  for(k=0;k<n;k++){
    if(bugs.length>=80){break;}
    bugs.push({x:x+(Math.random()-0.5)*50,y:y+(Math.random()-0.5)*50,
      vx:(Math.random()-0.5)*0.3,vy:(Math.random()-0.5)*0.3,
      r:2+Math.random()*2,ph:Math.random()*6.283});
  }
}
function setGrazers(n){
  while(grazers.length<n){
    grazers.push({x:Math.random()*W,y:Math.random()*H,a:Math.random()*6.283,fl:0});
  }
  while(grazers.length>n){grazers.pop();}
}
setGrazers(3);
addBugs(W/2,H/2,25);
c.addEventListener('click',function(e){
  var r=c.getBoundingClientRect();
  var x=(e.clientX-r.left)*W/r.width,y=(e.clientY-r.top)*H/r.height;
  addBugs(x,y,12);
  say('Bacteria added: '+bugs.length+' in the dish.');
});
document.getElementById('bacfeed').addEventListener('click',function(){
  var k;
  for(k=0;k<4;k++){addBugs(Math.random()*W,Math.random()*H,8);}
  say('Fed the dish: '+bugs.length+' bacteria.');
});
document.getElementById('bacclear').addEventListener('click',function(){
  bugs=[];eaten=0;say('Dish cleared.');
});
document.getElementById('bacn').addEventListener('input',function(e){
  setGrazers(Number(e.target.value));
});
function frame(t){
  ctx.clearRect(0,0,W,H);
  // dish rim
  ctx.strokeStyle='rgba(170,180,224,0.25)';ctx.lineWidth=2;
  ctx.beginPath();ctx.ellipse(W/2,H/2,W/2-8,H/2-8,0,0,6.283);ctx.stroke();
  // bacteria drift and glow
  bugs.forEach(function(b){
    b.x+=b.vx;b.y+=b.vy;
    if(b.x<10||b.x>W-10){b.vx*=-1;}
    if(b.y<10||b.y>H-10){b.vy*=-1;}
    var g=0.5+0.4*Math.sin(t/400+b.ph);
    ctx.fillStyle='rgba(120,230,160,'+g+')';
    ctx.beginPath();ctx.arc(b.x,b.y,b.r,0,6.283);ctx.fill();
  });
  // grazers chase the nearest bacterium
  grazers.forEach(function(gz){
    var best=-1,bd=1e9,i;
    for(i=0;i<bugs.length;i++){
      var d=Math.hypot(bugs[i].x-gz.x,bugs[i].y-gz.y);
      if(d<bd){bd=d;best=i;}
    }
    if(best>=0){
      var ta=Math.atan2(bugs[best].y-gz.y,bugs[best].x-gz.x);
      var da=ta-gz.a;
      while(da>Math.PI){da-=6.283;}
      while(da<-Math.PI){da+=6.283;}
      gz.a+=da*0.08;
      gz.x+=Math.cos(gz.a)*1.4;
      gz.y+=Math.sin(gz.a)*1.4;
      if(bd<12){
        bugs.splice(best,1);eaten++;gz.fl=1;
        blip(eaten);
        say('Munch! '+eaten+' eaten, '+bugs.length+' left. Note: '+names[eaten%names.length]+'.');
      }
    }else{
      gz.a+=0.02;gz.x+=Math.cos(gz.a)*0.5;gz.y+=Math.sin(gz.a)*0.5;
    }
    if(gz.x<0){gz.x=0;}
    if(gz.x>W){gz.x=W;}
    if(gz.y<0){gz.y=0;}
    if(gz.y>H){gz.y=H;}
    gz.fl*=0.92;
    ctx.save();
    ctx.translate(gz.x,gz.y);ctx.rotate(gz.a);
    ctx.fillStyle='rgba(243,201,105,'+(0.6+gz.fl*0.4)+')';
    ctx.beginPath();ctx.ellipse(0,0,13+gz.fl*3,8+gz.fl*3,0,0,6.283);ctx.fill();
    ctx.fillStyle='#101840';
    ctx.beginPath();ctx.arc(6,0,2,0,6.283);ctx.fill();
    ctx.restore();
  });
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
})();
