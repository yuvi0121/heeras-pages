(function(){
'use strict';
var canvas=document.getElementById('sky');
var ctx=canvas.getContext('2d');
var W=canvas.width,H=canvas.height;
var slider=document.getElementById('strength');
var statusEl=document.getElementById('status');
var names=['A','C','D','Eb','E','G'];
var freqs=[220,261.63,293.66,311.13,329.63,392];
var stars=[];
var i;
for(i=0;i<6;i++){
  stars.push({x:70+i*100,y:300-i*38,name:names[i],f:freqs[i],lit:0,scent:[]});
}
var thread=[];
var audio=null;
var playing=false;
var timer=null;

function getAudio(){
  if(!audio){
    var AC=window.AudioContext||window.webkitAudioContext;
    if(AC){audio=new AC();}
  }
  return audio;
}
function tone(f){
  var a=getAudio();
  if(!a){return;}
  var o=a.createOscillator();
  var g=a.createGain();
  o.type='sine';
  o.frequency.value=f;
  g.gain.setValueAtTime(0.0001,a.currentTime);
  g.gain.exponentialRampToValueAtTime(0.25,a.currentTime+0.02);
  g.gain.exponentialRampToValueAtTime(0.0001,a.currentTime+0.7);
  o.connect(g);g.connect(a.destination);
  o.start();o.stop(a.currentTime+0.75);
}
function hit(idx){
  var s=stars[idx];
  s.lit=1;
  tone(s.f);
  var n=Number(slider.value);
  var k;
  for(k=0;k<n*2;k++){
    s.scent.push({x:s.x+(Math.random()-0.5)*10,y:s.y,vy:0.5+Math.random()*0.8,ph:Math.random()*6.28,life:1});
  }
  thread.push(idx);
  if(thread.length>12){thread.shift();}
  statusEl.textContent='Star '+s.name+' sniffed.';
}
canvas.addEventListener('click',function(e){
  var r=canvas.getBoundingClientRect();
  var x=(e.clientX-r.left)*W/r.width;
  var y=(e.clientY-r.top)*H/r.height;
  var best=-1,bd=1e9,j;
  for(j=0;j<stars.length;j++){
    var d=Math.hypot(stars[j].x-x,stars[j].y-y);
    if(d<bd){bd=d;best=j;}
  }
  if(bd<45){hit(best);}
});
document.getElementById('clear').addEventListener('click',function(){
  thread=[];
  stars.forEach(function(s){s.lit=0;s.scent=[];});
  statusEl.textContent='Cleared.';
});
document.getElementById('play').addEventListener('click',function(){
  var btn=this;
  if(playing){
    clearInterval(timer);playing=false;btn.textContent='Sniff the scale';return;
  }
  playing=true;btn.textContent='Stop';
  var step=0,dir=1;
  timer=setInterval(function(){
    hit(step);
    step+=dir;
    if(step>=stars.length){step=stars.length-2;dir=-1;}
    if(step<0){clearInterval(timer);playing=false;btn.textContent='Sniff the scale';}
  },420);
});

function drawNose(t){
  var nx=40,ny=H-30;
  ctx.fillStyle='#2a2a33';
  ctx.beginPath();ctx.ellipse(nx,ny,22,15,0,0,6.283);ctx.fill();
  ctx.fillStyle='#000';
  ctx.beginPath();ctx.ellipse(nx-6,ny-2,4,5,0,0,6.283);ctx.fill();
  ctx.beginPath();ctx.ellipse(nx+6,ny-2,4,5,0,0,6.283);ctx.fill();
  var s=3+Math.sin(t/200)*1.5;
  ctx.strokeStyle='rgba(243,201,105,0.5)';
  ctx.lineWidth=1.5;
  ctx.beginPath();ctx.arc(nx+22,ny-8,s+6,-0.8,0.8);ctx.stroke();
}
function frame(t){
  ctx.clearRect(0,0,W,H);
  var k;
  for(k=0;k<40;k++){
    ctx.fillStyle='rgba(255,255,255,'+(0.2+0.2*Math.sin(t/700+k))+')';
    ctx.fillRect((k*97)%W,(k*53)%(H-60),1.5,1.5);
  }
  if(thread.length>1){
    ctx.strokeStyle='rgba(243,201,105,0.6)';
    ctx.lineWidth=2;
    ctx.beginPath();
    thread.forEach(function(idx,n){
      var s=stars[idx];
      if(n===0){ctx.moveTo(s.x,s.y);}else{ctx.lineTo(s.x,s.y);}
    });
    ctx.stroke();
  }
  stars.forEach(function(s){
    s.lit*=0.985;
    var glow=0.35+s.lit*0.65;
    ctx.fillStyle='rgba(243,201,105,'+glow+')';
    ctx.beginPath();ctx.arc(s.x,s.y,7+s.lit*5,0,6.283);ctx.fill();
    ctx.fillStyle='#cfd6ff';
    ctx.font='14px sans-serif';
    ctx.fillText(s.name,s.x-6,s.y+24);
    var p;
    for(p=s.scent.length-1;p>=0;p--){
      var q=s.scent[p];
      q.y-=q.vy;
      q.x+=Math.sin(t/300+q.ph)*0.6*(Number(slider.value)/5);
      q.life-=0.006;
      if(q.life<=0){s.scent.splice(p,1);continue;}
      ctx.fillStyle='rgba(160,220,200,'+(q.life*0.6)+')';
      ctx.beginPath();ctx.arc(q.x,q.y,2.2,0,6.283);ctx.fill();
    }
  });
  drawNose(t);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
})();
