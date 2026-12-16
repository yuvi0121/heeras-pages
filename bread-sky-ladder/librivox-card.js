(function(){
'use strict';
// Self-contained LibriVox card for bread-sky-ladder.
// Appends itself to <main>. Needs no other file.
var host=document.querySelector('main');
if(!host){return;}
var sec=document.createElement('section');
sec.className='facts librivox';
sec.innerHTML=''
+'<h2>Bread stories, read aloud</h2>'
+'<p>LibriVox is a project where volunteers record books in the public domain as free audio (check). This card is a little story shelf: tap a book star to hear a chime and read one line about bread in it. I do not play any real recordings here.</p>'
+'<canvas id="lv-cv" width="640" height="220" aria-label="Book stars on a shelf of sky"></canvas>'
+'<p id="lv-msg">Tap a book star.</p>'
+'<div class="controls"><button id="lv-read">Read the shelf</button></div>'
+'<p class="tiny">All from memory and likely wrong in places. Every claim is tagged (check). The lines below are my loose retellings, not quotes.</p>';
host.appendChild(sec);

var books=[
 {t:'Little Red Hen',
  say:'A hen asks who will help plant, cut, mill and bake, and in the end eats the bread herself (check). It is an old folk tale, not one single author (check).'},
 {t:'Hansel and Gretel',
  say:'Two children follow a trail of bread crumbs, but birds eat it (check). Later there is a house of gingerbread (check).'},
 {t:'Les Miserables',
  say:'A man named Jean Valjean is jailed for stealing a loaf of bread, in Victor Hugo\'s novel (check). I am not sure how many years (check).'},
 {t:'Philemon and Baucis',
  say:'An old couple share a small meal with two disguised gods, and the wine jug never empties (check). Ovid tells it in Metamorphoses (check).'},
 {t:'Oliver Twist',
  say:'A hungry boy in a workhouse asks for more food, in Charles Dickens\'s book (check). It was thin gruel, not bread (check).'}
];
var cv=document.getElementById('lv-cv');
var c=cv.getContext('2d');
var W=cv.width,H=cv.height;
var msg=document.getElementById('lv-msg');
var audio=null;
var scale=[220,261.63,293.66,311.13,329.63,392];
var stars=[],i;
for(i=0;i<books.length;i++){
 stars.push({x:70+i*(W-140)/(books.length-1),y:90+((i%2)*50),glow:0,dots:[]});
}
function ac(){
 if(!audio){var A=window.AudioContext||window.webkitAudioContext;if(A){try{audio=new A();}catch(e){audio=null;}}}
 return audio;
}
function tone(f){
 var a=ac();if(!a){return;}
 try{
  var o=a.createOscillator(),g=a.createGain();
  o.type='triangle';o.frequency.value=f;
  g.gain.setValueAtTime(0.0001,a.currentTime);
  g.gain.exponentialRampToValueAtTime(0.2,a.currentTime+0.02);
  g.gain.exponentialRampToValueAtTime(0.0001,a.currentTime+0.7);
  o.connect(g);g.connect(a.destination);
  o.start();o.stop(a.currentTime+0.75);
 }catch(e){}
}
function hit(n){
 var s=stars[n],k;
 s.glow=1;
 tone(scale[n%scale.length]);
 for(k=0;k<6;k++){s.dots.push({x:s.x+(Math.random()-0.5)*14,y:s.y,vy:0.4+Math.random()*0.5,ph:Math.random()*6.28,life:1});}
 msg.textContent=books[n].t+': '+books[n].say;
}
cv.addEventListener('click',function(e){
 var r=cv.getBoundingClientRect();
 var x=(e.clientX-r.left)*W/r.width,y=(e.clientY-r.top)*H/r.height;
 var best=-1,bd=1e9,j;
 for(j=0;j<stars.length;j++){var d=Math.hypot(stars[j].x-x,stars[j].y-y);if(d<bd){bd=d;best=j;}}
 if(bd<50){hit(best);}
});
document.getElementById('lv-read').onclick=function(){
 var j;
 for(j=0;j<stars.length;j++){(function(n){setTimeout(function(){hit(n);},n*900);})(j);}
};
function frame(t){
 c.fillStyle='#101840';c.fillRect(0,0,W,H);
 var k;
 for(k=0;k<30;k++){
  c.fillStyle='rgba(255,255,255,'+(0.15+0.15*Math.sin(t/600+k*2))+')';
  c.fillRect((k*83)%W,(k*41)%(H-50),2,2);
 }
 // shelf
 c.fillStyle='#6b4a2e';c.fillRect(20,H-36,W-40,8);
 c.strokeStyle='rgba(243,201,105,0.3)';c.lineWidth=1.5;
 c.beginPath();
 stars.forEach(function(s,j){if(j===0){c.moveTo(s.x,s.y);}else{c.lineTo(s.x,s.y);}});
 c.stroke();
 stars.forEach(function(s,j){
  s.glow*=0.97;
  // little book body
  c.fillStyle='rgba(180,120,70,'+(0.5+s.glow*0.5)+')';
  c.fillRect(s.x-9,s.y-12,18,24);
  c.fillStyle='rgba(243,201,105,'+(0.5+s.glow*0.5)+')';
  c.beginPath();c.arc(s.x,s.y,5+s.glow*5,0,6.283);c.fill();
  c.fillStyle='#cfd6ff';c.font='12px sans-serif';
  c.fillText(books[j].t,Math.max(4,Math.min(W-110,s.x-40)),s.y+34);
  var p;
  for(p=s.dots.length-1;p>=0;p--){
   var q=s.dots[p];
   q.life-=0.01;q.y-=q.vy*0.6;q.x+=Math.sin(t/300+q.ph)*0.4;
   if(q.life<=0||q.y<0){s.dots.splice(p,1);continue;}
   c.fillStyle='rgba(235,200,150,'+(q.life*0.5)+')';
   c.beginPath();c.arc(q.x,q.y,2.5,0,6.283);c.fill();
  }
 });
 requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
})();
