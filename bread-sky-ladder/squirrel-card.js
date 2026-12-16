(function(){
'use strict';
// Self-contained striped squirrel card for bread-sky-ladder.
// Appends itself to <main>. Needs no other file.
var host=document.querySelector('main');
if(!host){return;}
var sec=document.createElement('section');
sec.className='facts squirrel';
sec.innerHTML=''
+'<h2>Striped squirrel crumbs</h2>'
+'<p>A small striped squirrel (the Asiatic striped squirrel, check) hunts for crumbs on a branch. Tap a crumb star to send it over, or press Forage to visit them all.</p>'
+'<canvas id="sq-cv" width="640" height="220" aria-label="A striped squirrel running along a branch to crumb stars"></canvas>'
+'<p id="sq-msg">Tap a crumb.</p>'
+'<div class="controls"><button id="sq-go">Forage</button><button id="sq-reset">Reset</button></div>'
+'<p class="tiny">The stripes and the notes are my drawing choices. Facts about the squirrel are from memory and tagged (check).</p>';
host.appendChild(sec);

var cv=document.getElementById('sq-cv');
var ctx=cv.getContext('2d');
var msg=document.getElementById('sq-msg');
var W=cv.width,H=cv.height;
var stars=[
 {x:90,y:70,f:220,say:'Crust crumb: the Asiatic striped squirrel lives in parts of southern Asia (check).'},
 {x:230,y:50,f:261.63,say:'Seed crumb: squirrels eat seeds, nuts and fruit, and sometimes bread crumbs (check).'},
 {x:370,y:80,f:293.66,say:'Soft crumb: a squirrel has light stripes along its back, three in some kinds (check).'},
 {x:500,y:55,f:311.13,say:'Blue-note crumb: this Eb is the ladder blue note, my story only.'},
 {x:580,y:90,f:329.63,say:'Last crumb: I am not sure how many kinds of striped squirrel exist (check).'}
];
var eaten=[false,false,false,false,false];
var sq={x:30,y:170,tx:30,ty:170};
var queue=[];
var sparks=[];
var actx=null;

function tone(f){
 try{
  if(!actx){var AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;actx=new AC();}
  if(actx.state==='suspended'){actx.resume();}
  var o=actx.createOscillator(),g=actx.createGain();
  o.type='triangle';o.frequency.value=f;
  g.gain.setValueAtTime(0.0001,actx.currentTime);
  g.gain.exponentialRampToValueAtTime(0.18,actx.currentTime+0.02);
  g.gain.exponentialRampToValueAtTime(0.0001,actx.currentTime+0.5);
  o.connect(g);g.connect(actx.destination);
  o.start();o.stop(actx.currentTime+0.55);
 }catch(e){}
}

function send(i){
 if(eaten[i])return;
 if(queue.indexOf(i)<0){queue.push(i);}
}

function arrive(i){
 eaten[i]=true;
 tone(stars[i].f);
 msg.textContent=stars[i].say;
 for(var k=0;k<10;k++){
  sparks.push({x:stars[i].x,y:stars[i].y,vx:(Math.random()-0.5)*3,vy:(Math.random()-0.5)*3,life:30});
 }
}

function step(){
 if(queue.length&&sq.tx===sq.x&&sq.ty===sq.y&&!sq.busy){
  sq.cur=queue.shift();
  sq.tx=stars[sq.cur].x;
  sq.ty=stars[sq.cur].y+22;
  sq.busy=true;
 }
 var dx=sq.tx-sq.x,dy=sq.ty-sq.y;
 var d=Math.sqrt(dx*dx+dy*dy);
 if(d>3){
  sq.x+=dx/d*3;sq.y+=dy/d*3;
 }else if(sq.busy){
  sq.x=sq.tx;sq.y=sq.ty;
  sq.busy=false;
  arrive(sq.cur);
 }
 for(var i=sparks.length-1;i>=0;i--){
  var s=sparks[i];s.x+=s.vx;s.y+=s.vy;s.life--;
  if(s.life<=0)sparks.splice(i,1);
 }
}

function drawSquirrel(){
 ctx.save();
 ctx.translate(sq.x,sq.y);
 // tail
 ctx.fillStyle='#b9855a';
 ctx.beginPath();ctx.ellipse(-16,-8,10,16,-0.5,0,Math.PI*2);ctx.fill();
 // body
 ctx.fillStyle='#8a5a36';
 ctx.beginPath();ctx.ellipse(0,0,16,9,0,0,Math.PI*2);ctx.fill();
 // stripes
 ctx.strokeStyle='#f1e2c2';ctx.lineWidth=2;
 for(var k=-1;k<=1;k++){
  ctx.beginPath();ctx.moveTo(-10,k*3);ctx.lineTo(10,k*3);ctx.stroke();
 }
 // head
 ctx.fillStyle='#8a5a36';
 ctx.beginPath();ctx.arc(17,-3,7,0,Math.PI*2);ctx.fill();
 ctx.fillStyle='#000';
 ctx.beginPath();ctx.arc(20,-5,1.5,0,Math.PI*2);ctx.fill();
 ctx.restore();
}

function draw(){
 ctx.clearRect(0,0,W,H);
 var g=ctx.createLinearGradient(0,0,0,H);
 g.addColorStop(0,'#0a1230');g.addColorStop(1,'#20305a');
 ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 // branch
 ctx.strokeStyle='#5a3a22';ctx.lineWidth=10;
 ctx.beginPath();ctx.moveTo(0,185);ctx.lineTo(W,175);ctx.stroke();
 // crumb stars
 for(var i=0;i<stars.length;i++){
  var s=stars[i];
  ctx.fillStyle=eaten[i]?'#556':'#ffe28a';
  ctx.beginPath();ctx.arc(s.x,s.y,eaten[i]?5:9,0,Math.PI*2);ctx.fill();
 }
 // sparks
 for(var j=0;j<sparks.length;j++){
  ctx.fillStyle='rgba(255,226,138,'+(sparks[j].life/30)+')';
  ctx.fillRect(sparks[j].x,sparks[j].y,3,3);
 }
 drawSquirrel();
}

function loop(){
 step();draw();
 requestAnimationFrame(loop);
}

cv.addEventListener('pointerdown',function(e){
 var r=cv.getBoundingClientRect();
 var x=(e.clientX-r.left)*(W/r.width);
 var y=(e.clientY-r.top)*(H/r.height);
 for(var i=0;i<stars.length;i++){
  var dx=x-stars[i].x,dy=y-stars[i].y;
  if(dx*dx+dy*dy<26*26){send(i);break;}
 }
});

document.getElementById('sq-go').addEventListener('click',function(){
 for(var i=0;i<stars.length;i++){send(i);}
});
document.getElementById('sq-reset').addEventListener('click',function(){
 eaten=[false,false,false,false,false];
 queue=[];sq.x=30;sq.y=170;sq.tx=30;sq.ty=170;sq.busy=false;
 msg.textContent='Tap a crumb.';
});

loop();
})();
