(function(){
'use strict';
// Foraging card for dog-nose-blues-sky.
// Self-contained: builds its own card and canvas, needs no other file.
// A dog forages in a night meadow. Six patches, each a blues-ladder note.
// Tap a patch to sniff it: some hide a treat (mushroom, berry, nut),
// some hide nothing. Found treats go into a basket and play their note.
var notes=[
  {n:'A',f:220.00},
  {n:'C',f:261.63},
  {n:'D',f:293.66},
  {n:'Eb',f:311.13},
  {n:'E',f:329.63},
  {n:'G',f:392.00}
];
var finds=['mushroom','berry','nut','acorn','herb','root'];
var card=document.createElement('section');
card.className='facts forage';
card.innerHTML='<h2>Forage the meadow</h2>'+
'<p>Six patches of ground, one for each note of the blues ladder. Tap a patch to sniff it. A treat may be hiding there. Each find goes in the basket and sings its note.</p>'+
'<canvas id="forc" width="640" height="260" style="width:100%;height:auto;background:#101840;border-radius:10px;touch-action:manipulation"></canvas>'+
'<div class="controls"><button id="fornew">New meadow</button>'+
'<button id="forplay">Play my basket</button></div>'+
'<p id="fors" style="color:#f3c969;min-height:1.4em">Tap a patch to sniff.</p>'+
'<ul><li>Foraging means searching for wild food (check).</li>'+
'<li>Never eat a wild mushroom you cannot identify for certain; some are poisonous (check).</li>'+
'<li>Squirrels often forage for nuts and bury them to find later (check).</li>'+
'<li>Dogs find things by smell far better than by sight (check).</li>'+
'<li>The treats and their positions here are random and invented, not real data.</li></ul>';
var main=document.querySelector('main')||document.body;
main.appendChild(card);
var c=document.getElementById('forc');
var ctx=c.getContext('2d');
var W=c.width,H=c.height;
var audio=null;
var patches=[];
var basket=[];
var nose=null;
function getAudio(){
  if(!audio){var AC=window.AudioContext||window.webkitAudioContext;if(AC){audio=new AC();}}
  return audio;
}
function say(t){document.getElementById('fors').textContent=t;}
function tone(f,when,len,vol){
  var a=getAudio();if(!a){return;}
  var t0=a.currentTime+(when||0);
  var o=a.createOscillator(),g=a.createGain();
  o.type='triangle';o.frequency.value=f;
  g.gain.setValueAtTime(0.0001,t0);
  g.gain.exponentialRampToValueAtTime(vol||0.2,t0+0.03);
  g.gain.exponentialRampToValueAtTime(0.0001,t0+(len||0.8));
  o.connect(g);g.connect(a.destination);
  o.start(t0);o.stop(t0+(len||0.8)+0.05);
}
function sniffSound(){
  var a=getAudio();if(!a){return;}
  var len=0.25,t0=a.currentTime;
  var buf=a.createBuffer(1,Math.floor(a.sampleRate*len),a.sampleRate);
  var d=buf.getChannelData(0),i;
  for(i=0;i<d.length;i++){d[i]=(Math.random()*2-1)*(1-i/d.length)*0.3;}
  var s=a.createBufferSource();s.buffer=buf;
  var g=a.createGain();g.gain.value=0.3;
  s.connect(g);g.connect(a.destination);s.start(t0);
}
function build(){
  patches=[];basket=[];nose=null;
  var i,hasCount=0;
  for(i=0;i<notes.length;i++){
    var has=Math.random()<0.55;
    if(has){hasCount++;}
    patches.push({
      n:notes[i].n,f:notes[i].f,
      x:70+i*100,y:150+((i%2)?30:-20)+Math.random()*30,
      has:has,thing:finds[Math.floor(Math.random()*finds.length)],
      sniffed:false,glow:0
    });
  }
  if(hasCount===0){patches[0].has=true;}
  updateBasket();
  say('A new meadow. Tap a patch to sniff.');
}
function updateBasket(){}
function hit(x,y){
  var j;
  for(j=0;j<patches.length;j++){
    if(Math.hypot(patches[j].x-x,patches[j].y-y)<42){return patches[j];}
  }
  return null;
}
c.addEventListener('click',function(e){
  var r=c.getBoundingClientRect();
  var x=(e.clientX-r.left)*W/r.width,y=(e.clientY-r.top)*H/r.height;
  var p=hit(x,y);
  if(!p){return;}
  nose={x:p.x,y:p.y-30,t:0};
  sniffSound();
  if(p.sniffed){say('You already sniffed '+p.n+'.');return;}
  p.sniffed=true;p.glow=1;
  if(p.has){
    basket.push(p);
    tone(p.f,0.2,0.9,0.22);
    var left=patches.filter(function(q){return q.has&&!q.sniffed;}).length;
    say('Found a '+p.thing+' at '+p.n+'! Basket: '+basket.length+(left===0?'. That is every treat!':'.'));
  }else{
    tone(p.f*0.5,0.2,0.4,0.08);
    say('Only dirt and leaves at '+p.n+'.');
  }
});
document.getElementById('fornew').addEventListener('click',build);
document.getElementById('forplay').addEventListener('click',function(){
  if(basket.length===0){say('The basket is empty. Sniff some patches first.');return;}
  basket.forEach(function(p,i){tone(p.f,i*0.4,0.8,0.2);});
  say('Your basket sings '+basket.map(function(p){return p.n;}).join(', ')+'.');
});
function drawStar(x,y,r){
  ctx.beginPath();
  var k;
  for(k=0;k<10;k++){
    var a=k*Math.PI/5-Math.PI/2,rr=(k%2)?r*0.45:r;
    ctx.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr);
  }
  ctx.closePath();ctx.fill();
}
function frame(){
  ctx.clearRect(0,0,W,H);
  // ground
  ctx.fillStyle='#16224f';
  ctx.fillRect(0,H-70,W,70);
  ctx.strokeStyle='rgba(160,220,200,0.35)';ctx.lineWidth=2;
  var g;
  for(g=0;g<W;g+=14){
    ctx.beginPath();ctx.moveTo(g,H-70);ctx.lineTo(g+3,H-80-((g*7)%9));ctx.stroke();
  }
  // patches
  patches.forEach(function(p){
    p.glow*=0.97;
    ctx.fillStyle=p.sniffed?'rgba(90,70,50,0.9)':'rgba(60,50,40,0.8)';
    ctx.beginPath();ctx.ellipse(p.x,p.y+14,36,14,0,0,6.283);ctx.fill();
    if(p.sniffed&&p.has){
      ctx.fillStyle='rgba(243,201,105,'+(0.7+p.glow*0.3)+')';
      drawStar(p.x,p.y-4,14+p.glow*6);
    }else if(p.sniffed){
      ctx.strokeStyle='rgba(170,180,224,0.6)';ctx.lineWidth=2;
      ctx.beginPath();ctx.moveTo(p.x-8,p.y-2);ctx.lineTo(p.x+8,p.y+8);
      ctx.moveTo(p.x+8,p.y-2);ctx.lineTo(p.x-8,p.y+8);ctx.stroke();
    }else{
      ctx.fillStyle='rgba(170,180,224,0.35)';
      ctx.beginPath();ctx.arc(p.x,p.y,6,0,6.283);ctx.fill();
    }
    ctx.fillStyle='#cfd6ff';ctx.font='14px sans-serif';
    ctx.fillText(p.n,p.x-8,p.y+44);
  });
  // dog nose
  if(nose){
    nose.t+=0.08;
    var bob=Math.sin(nose.t*6)*3;
    ctx.fillStyle='#1b1b24';
    ctx.beginPath();ctx.ellipse(nose.x,nose.y+bob,12,9,0,0,6.283);ctx.fill();
    ctx.fillStyle='#fff';
    ctx.beginPath();ctx.arc(nose.x-3,nose.y+bob-3,2,0,6.283);ctx.fill();
    if(nose.t>4){nose=null;}
  }
  // basket
  ctx.fillStyle='rgba(180,130,70,0.9)';
  ctx.fillRect(W-90,H-60,70,40);
  ctx.fillStyle='#f3c969';ctx.font='13px sans-serif';
  ctx.fillText('basket '+basket.length,W-88,H-66);
  var b;
  for(b=0;b<basket.length;b++){
    ctx.fillStyle='rgba(243,201,105,0.9)';
    ctx.beginPath();ctx.arc(W-80+b*11,H-52,4,0,6.283);ctx.fill();
  }
  requestAnimationFrame(frame);
}
build();
requestAnimationFrame(frame);
})();
