(function(){
'use strict';
// Steam locomotive card for dog-nose-blues-sky.
// Self-contained: builds its own card and canvas, needs no other file.
// A little steam engine rolls across the night. Its chuffs are the
// beat; a slider sets speed. Tap the whistle to sound a blue-note
// whistle (a three-note chord, loosely A minor blues flavoured).
// The dog sits at the window and sniffs the coal smoke.
var card=document.createElement('section');
card.className='facts loco';
card.innerHTML='<h2>Steam locomotive blues</h2>'+
'<p>A steam engine rolls along under the stars. Its chuffs keep the beat, the faster it goes, the quicker the chuff. Press Whistle for a bluesy chord, or Go to start the wheels.</p>'+
'<canvas id="lococ" width="640" height="240" style="width:100%;height:auto;background:#101840;border-radius:10px;touch-action:manipulation"></canvas>'+
'<div class="controls"><button id="locogo">Go</button>'+
'<button id="locowhistle">Whistle</button>'+
'<label>Speed <input id="locospd" type="range" min="1" max="10" value="4"></label></div>'+
'<p id="locos" style="color:#f3c969;min-height:1.4em">Press Go.</p>'+
'<ul><li>A steam locomotive makes steam by burning coal, wood or oil to boil water (check).</li>'+
'<li>The chuff sound comes from exhaust steam pushed out of the cylinders in bursts (check).</li>'+
'<li>Most steam locos have four chuffs per full wheel turn, two per cylinder (check).</li>'+
'<li>The coupling rods link the driving wheels so they turn together (check).</li>'+
'<li>Train rhythms show up in a lot of blues and country songs (check).</li>'+
'<li>The whistle chord here is my guess at a bluesy sound, not a real locomotive whistle (check).</li></ul>';
var main=document.querySelector('main')||document.body;
main.appendChild(card);
var c=document.getElementById('lococ');
var ctx=c.getContext('2d');
var W=c.width,H=c.height;
var spd=document.getElementById('locospd');
var running=false;
var audio=null;
var wheelAng=0;
var chuffAcc=0;
var puffs=[];
var scroll=0;
var whistleT=0;
var lastMs=0;
var stars=[];
var i;
for(i=0;i<40;i++){stars.push({x:Math.random()*W,y:Math.random()*130,r:0.6+Math.random()*1.4});}
function getAudio(){
  if(!audio){var AC=window.AudioContext||window.webkitAudioContext;if(AC){audio=new AC();}}
  return audio;
}
function say(t){document.getElementById('locos').textContent=t;}
function chuff(){
  var a=getAudio();if(!a){return;}
  var t0=a.currentTime;
  // short burst of noise shaped like a chuff
  var len=0.12;
  var buf=a.createBuffer(1,Math.floor(a.sampleRate*len),a.sampleRate);
  var d=buf.getChannelData(0),k;
  for(k=0;k<d.length;k++){d[k]=(Math.random()*2-1)*(1-k/d.length);}
  var src=a.createBufferSource();src.buffer=buf;
  var f=a.createBiquadFilter();f.type='lowpass';f.frequency.value=900;
  var g=a.createGain();
  g.gain.setValueAtTime(0.0001,t0);
  g.gain.exponentialRampToValueAtTime(0.25,t0+0.01);
  g.gain.exponentialRampToValueAtTime(0.0001,t0+len);
  src.connect(f);f.connect(g);g.connect(a.destination);
  src.start(t0);
  // low thump under the chuff
  var o=a.createOscillator(),og=a.createGain();
  o.type='sine';o.frequency.setValueAtTime(90,t0);
  o.frequency.exponentialRampToValueAtTime(55,t0+0.1);
  og.gain.setValueAtTime(0.0001,t0);
  og.gain.exponentialRampToValueAtTime(0.18,t0+0.01);
  og.gain.exponentialRampToValueAtTime(0.0001,t0+0.12);
  o.connect(og);og.connect(a.destination);
  o.start(t0);o.stop(t0+0.15);
  puffs.push({x:W-150,y:70,r:6,a:0.9,vx:-0.4,vy:-0.7});
}
function whistle(){
  var a=getAudio();if(!a){return;}
  var t0=a.currentTime;
  // A, C, Eb: a minor-ish chord with the blue note in it
  var fs=[440,523.25,622.25];
  fs.forEach(function(fr,idx){
    var o=a.createOscillator(),g=a.createGain();
    o.type='triangle';
    o.frequency.setValueAtTime(fr*0.97,t0);
    o.frequency.exponentialRampToValueAtTime(fr,t0+0.12);
    o.frequency.setValueAtTime(fr,t0+0.9);
    o.frequency.exponentialRampToValueAtTime(fr*0.96,t0+1.5);
    g.gain.setValueAtTime(0.0001,t0);
    g.gain.exponentialRampToValueAtTime(0.1-idx*0.01,t0+0.08);
    g.gain.setValueAtTime(0.1-idx*0.01,t0+0.9);
    g.gain.exponentialRampToValueAtTime(0.0001,t0+1.5);
    o.connect(g);g.connect(a.destination);
    o.start(t0);o.stop(t0+1.55);
  });
  whistleT=1;
  say('Whooo: A, C and E-flat together, a bluesy whistle.');
}
document.getElementById('locogo').addEventListener('click',function(){
  running=!running;
  this.textContent=running?'Stop':'Go';
  if(running){getAudio();say('Chuff chuff chuff... the engine rolls.');}
  else{say('The engine rests.');}
});
document.getElementById('locowhistle').addEventListener('click',whistle);
function drawLoco(){
  var gy=190; // rail line
  // rails and ties scroll backward
  ctx.fillStyle='#2a2a35';ctx.fillRect(0,gy,W,6);
  ctx.fillStyle='#14141c';
  var off=((scroll%40)+40)%40,x;
  for(x=-40+off;x<W+40;x+=40){ctx.fillRect(x,gy+6,16,6);}
  // boiler
  ctx.fillStyle='#2b2f3a';
  ctx.fillRect(W-340,gy-80,200,60);
  ctx.beginPath();ctx.arc(W-140,gy-50,30,-1.5708,1.5708);ctx.fill();
  // cab
  ctx.fillStyle='#3a2b2b';ctx.fillRect(W-400,gy-100,70,80);
  ctx.fillStyle='#f3c969';ctx.fillRect(W-385,gy-85,28,22); // window
  // chimney
  ctx.fillStyle='#14141c';
  ctx.fillRect(W-180,gy-125,22,45);
  ctx.beginPath();ctx.moveTo(W-185,gy-125);ctx.lineTo(W-153,gy-125);ctx.lineTo(W-160,gy-138);ctx.lineTo(W-178,gy-138);ctx.closePath();ctx.fill();
  // dome
  ctx.beginPath();ctx.arc(W-250,gy-80,16,Math.PI,0);ctx.fill();
  // dog in the window
  ctx.fillStyle='#c9a36a';
  ctx.beginPath();ctx.arc(W-371,gy-70,8,0,6.283);ctx.fill();
  ctx.beginPath();ctx.moveTo(W-364,gy-72);ctx.lineTo(W-352,gy-70+(running?-2:0));ctx.lineTo(W-364,gy-66);ctx.closePath();ctx.fill();
  ctx.fillStyle='#8b6a3d';ctx.beginPath();ctx.ellipse(W-376,gy-64,3,6,0.2,0,6.283);ctx.fill();
  // cowcatcher at front
  ctx.fillStyle='#14141c';
  ctx.beginPath();ctx.moveTo(W-110,gy-20);ctx.lineTo(W-90,gy+4);ctx.lineTo(W-120,gy+4);ctx.closePath();ctx.fill();
  // wheels
  var wx=[W-370,W-310,W-250,W-190];
  var wr=[16,16,22,22];
  wx.forEach(function(px,idx){
    var r=idx>1?26:16;
    ctx.fillStyle='#1b1b24';
    ctx.beginPath();ctx.arc(px,gy-r+3,r,0,6.283);ctx.fill();
    ctx.strokeStyle='#c9ced8';ctx.lineWidth=2;
    ctx.beginPath();ctx.arc(px,gy-r+3,r-3,0,6.283);ctx.stroke();
    var sx=Math.cos(wheelAng)*(r-5),sy=Math.sin(wheelAng)*(r-5);
    ctx.beginPath();ctx.moveTo(px,gy-r+3);ctx.lineTo(px+sx,gy-r+3+sy);ctx.stroke();
  });
  // coupling rod linking the two big wheels
  var rr=26,cx1=wx[2]+Math.cos(wheelAng)*(rr-8),cy1=gy-rr+3+Math.sin(wheelAng)*(rr-8);
  var cx2=wx[3]+Math.cos(wheelAng)*(rr-8),cy2=gy-rr+3+Math.sin(wheelAng)*(rr-8);
  ctx.strokeStyle='#e0b857';ctx.lineWidth=4;
  ctx.beginPath();ctx.moveTo(cx1,cy1);ctx.lineTo(cx2,cy2);ctx.stroke();
  // whistle steam jet
  if(whistleT>0.05){
    ctx.fillStyle='rgba(235,240,255,'+(whistleT*0.7)+')';
    var wy;
    for(wy=0;wy<5;wy++){
      ctx.beginPath();ctx.arc(W-250+wy*4,gy-100-wy*14*(1-whistleT*0.3),5+wy*2,0,6.283);ctx.fill();
    }
  }
}
function frame(ms){
  var dt=lastMs?Math.min(0.05,(ms-lastMs)/1000):0.016;
  lastMs=ms;
  var s=Number(spd.value);
  ctx.clearRect(0,0,W,H);
  // sky and stars
  stars.forEach(function(st){
    if(running){st.x-=s*0.05;if(st.x<0){st.x=W;}}
    ctx.fillStyle='rgba(207,214,255,0.8)';
    ctx.beginPath();ctx.arc(st.x,st.y,st.r,0,6.283);ctx.fill();
  });
  // hills
  ctx.fillStyle='#0a1030';
  ctx.beginPath();ctx.moveTo(0,190);
  var hx;
  for(hx=0;hx<=W;hx+=20){ctx.lineTo(hx,170-20*Math.sin((hx+scroll*0.3)/80));}
  ctx.lineTo(W,190);ctx.closePath();ctx.fill();
  if(running){
    wheelAng+=dt*s*2.2;
    scroll+=dt*s*60;
    // four chuffs per wheel turn (check)
    chuffAcc+=dt*s*2.2*4/(Math.PI*2);
    while(chuffAcc>=1){chuffAcc-=1;chuff();}
  }
  whistleT*=0.97;
  drawLoco();
  // smoke puffs
  puffs.forEach(function(p){
    p.x+=p.vx*(0.5+s*0.2)-s*0.5;p.y+=p.vy;p.r+=0.25;p.a-=0.008;
    ctx.fillStyle='rgba(200,205,225,'+Math.max(0,p.a)+')';
    ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,6.283);ctx.fill();
  });
  puffs=puffs.filter(function(p){return p.a>0;});
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
})();
