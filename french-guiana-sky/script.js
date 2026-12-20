(function(){
'use strict';
var stars=[
{name:'Burrowing owl',x:110,y:90,f:220.00,col:'#f3c969',txt:'Burrowing owl: a small owl that nests underground and bobs its head when worried. Dog note: I would not dig up its hole. A (check).'},
{name:'Anilius',x:240,y:200,f:261.63,col:'#ff7a5c',txt:'Anilius, the false coral snake: red and black bands, lives mostly underground. A snake that looks like another snake. Dog note: sniff from far away. C (check).'},
{name:'Eunectes beniensis',x:360,y:110,f:293.66,col:'#7fd68a',txt:'Eunectes beniensis, the Bolivian anaconda: a big water snake, named for Beni in Bolivia, so a visiting star here. Dog note: stay away from the water. D (check).'},
{name:'Boidae',x:470,y:230,f:329.63,col:'#8fb4ff',txt:'Boidae, the boa family: snakes that squeeze instead of biting with venom. Anacondas are part of the family. Dog note: boa is not a dog toy. E (check).'},
{name:'French Guiana',x:560,y:100,f:392.00,col:'#e0a8ff',txt:'French Guiana: a green coast of rivers and forest. One star for the whole place. Dog note: smells, I imagine, like a very wet carpet of leaves. G (check).'}
];
var c=document.getElementById('sky');
var ctx=c.getContext('2d');
var W=c.width,H=c.height;
var audio=null;
var lit=[0,0,0,0,0];
var bg=[],i;
for(i=0;i<60;i++){bg.push({x:Math.random()*W,y:Math.random()*H,r:Math.random()*1.2+0.3,p:Math.random()*6});}
function getAudio(){
  if(!audio){var AC=window.AudioContext||window.webkitAudioContext;if(AC){audio=new AC();}}
  return audio;
}
function play(k){
  var a=getAudio();if(!a){return;}
  var t0=a.currentTime;
  var o=a.createOscillator(),g=a.createGain();
  o.type='triangle';o.frequency.value=stars[k].f;
  g.gain.setValueAtTime(0.0001,t0);
  g.gain.exponentialRampToValueAtTime(0.18,t0+0.02);
  g.gain.exponentialRampToValueAtTime(0.0001,t0+0.9);
  o.connect(g);g.connect(a.destination);
  o.start(t0);o.stop(t0+1);
}
function light(k){
  lit[k]=1;play(k);
  document.getElementById('title').textContent=stars[k].name;
  document.getElementById('body').textContent=stars[k].txt;
}
c.addEventListener('click',function(e){
  var r=c.getBoundingClientRect();
  var x=(e.clientX-r.left)*W/r.width,y=(e.clientY-r.top)*H/r.height;
  var k,best=-1,bd=1e9;
  for(k=0;k<stars.length;k++){
    var d=Math.hypot(stars[k].x-x,stars[k].y-y);
    if(d<bd){bd=d;best=k;}
  }
  if(best>=0&&bd<50){light(best);}
});
var timer=null;
document.getElementById('sweep').addEventListener('click',function(){
  if(timer){clearTimeout(timer);}
  var k=0;
  function next(){
    if(k>=stars.length){timer=null;return;}
    light(k);k++;timer=setTimeout(next,600);
  }
  next();
});
document.getElementById('reset').addEventListener('click',function(){
  if(timer){clearTimeout(timer);timer=null;}
  lit=[0,0,0,0,0];
  document.getElementById('title').textContent='Tap a star';
  document.getElementById('body').textContent='Nothing lit yet.';
});
function frame(t){
  ctx.clearRect(0,0,W,H);
  bg.forEach(function(b){
    ctx.globalAlpha=0.4+0.4*Math.sin(t/900+b.p);
    ctx.fillStyle='#cdd6ff';
    ctx.beginPath();ctx.arc(b.x,b.y,b.r,0,6.283);ctx.fill();
  });
  ctx.globalAlpha=1;
  // thread through lit stars
  ctx.strokeStyle='rgba(243,201,105,0.4)';ctx.lineWidth=1.5;ctx.beginPath();
  var started=false;
  stars.forEach(function(s,k){
    if(lit[k]>0.05){if(!started){ctx.moveTo(s.x,s.y);started=true;}else{ctx.lineTo(s.x,s.y);}}
  });
  ctx.stroke();
  stars.forEach(function(s,k){
    lit[k]*=0.995;
    var glow=0.25+lit[k]*0.75;
    ctx.globalAlpha=glow*0.35;
    ctx.fillStyle=s.col;
    ctx.beginPath();ctx.arc(s.x,s.y,22+lit[k]*10,0,6.283);ctx.fill();
    ctx.globalAlpha=1;
    ctx.fillStyle=s.col;
    ctx.beginPath();ctx.arc(s.x,s.y,8,0,6.283);ctx.fill();
    ctx.fillStyle='#dfe6ff';ctx.font='12px sans-serif';ctx.textAlign='center';
    ctx.fillText(s.name,s.x,s.y+30);
  });
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
})();
