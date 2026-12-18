(function(){
// scent-rainbow.js: a self-contained card for rainbow-sky.
// Idea: Dog sense of smell. A dog stands on the ground; seven scent threads,
// one per rainbow colour, drift toward its nose on a gentle wind. Tap a thread
// to hear its note and see a made-up smell name. Move the wind slider to bend
// the threads. Press Sniff to make the nose twitch and pull all threads in.
// Wire with one tag before </body>: <script src="scent-rainbow.js"></script>
// All smell names are my own invention. Facts are from memory, tagged (check).
var W=560,H=280;
var sec=document.createElement('section');
sec.className='facts';
sec.style.cssText='max-width:600px;margin:14px auto;text-align:center;';
var h=document.createElement('h2');
h.textContent='Smelling the rainbow';
h.style.cssText='font-size:1.05rem;margin:8px 0;';
sec.appendChild(h);

var cv=document.createElement('canvas');
cv.width=W;cv.height=H;
cv.setAttribute('aria-label','A dog on the ground with seven coloured scent threads drifting toward its nose, one for each rainbow colour');
cv.style.cssText='width:100%;max-width:560px;height:auto;border-radius:10px;background:#0b1026;touch-action:manipulation;';
sec.appendChild(cv);

var row=document.createElement('div');
row.style.cssText='display:flex;flex-wrap:wrap;gap:8px;justify-content:center;align-items:center;margin:10px 0;';
sec.appendChild(row);

var msg=document.createElement('p');
msg.style.cssText='min-height:2.6em;color:#ffd98a;margin:6px 8px;';
msg.textContent='Tap a thread to smell it.';
sec.appendChild(msg);

var ul=document.createElement('ul');
ul.style.cssText='text-align:left;max-width:520px;margin:6px auto;font-size:.9rem;color:#cfd6ff;';
[
 'A dog is often said to smell far better than a person, maybe thousands of times better for some smells, but the exact number is argued about. (check)',
 'Dogs are thought to have a lot more smell receptors in the nose than people do, in the hundreds of millions. (check)',
 'A dog has a special organ in the roof of the mouth, the vomeronasal organ, thought to help with some smells. (check)',
 'Smells do not really have rainbow colours; I painted them on as a game. (check)',
 'When a dog sniffs, it takes quick short breaths, and it can breathe out through slits at the side of the nose. (check)'
].forEach(function(t){var li=document.createElement('li');li.textContent=t;ul.appendChild(li);});
sec.appendChild(ul);

var all=document.querySelectorAll('.facts');
if(all.length)all[all.length-1].parentNode.insertBefore(sec,all[all.length-1].nextSibling);
else document.body.appendChild(sec);

var g=cv.getContext('2d');
var ac=null;
function audio(){if(!ac){var C=window.AudioContext||window.webkitAudioContext;if(C)ac=new C();}return ac;}
function tone(f,len){
 var c=audio();if(!c)return;
 var o=c.createOscillator(),gn=c.createGain();
 o.type='triangle';o.frequency.value=f;
 gn.gain.setValueAtTime(0.0001,c.currentTime);
 gn.gain.exponentialRampToValueAtTime(0.2,c.currentTime+0.02);
 gn.gain.exponentialRampToValueAtTime(0.0001,c.currentTime+len);
 o.connect(gn);gn.connect(c.destination);
 o.start();o.stop(c.currentTime+len+0.05);
}

var cols=['#ff3b3b','#ff9a2e','#ffe14a','#4cd964','#3ba7ff','#5b5bff','#b266ff'];
var notes=[261.63,293.66,329.63,349.23,392.0,440.0,493.88];
var names=['warm toast','orange peel','butter','cut grass','wet rain','old puddle','night flower'];

var nose={x:470,y:190};
var wind=0.5;
var sniff=0;
var glow=cols.map(function(){return 0;});
var t=0;

// each thread starts far left at a different height
var startY=[40,70,100,130,160,190,220];
var starts=startY.map(function(y){return {x:30,y:y};});

function pt(i,f){
 // point along thread i at fraction f (0 start, 1 nose)
 var s=starts[i];
 var x=s.x+(nose.x-s.x)*f;
 var y=s.y+(nose.y-s.y)*f;
 var bend=Math.sin(f*Math.PI)*(wind-0.5)*120;
 var wob=Math.sin(t*2+i+f*7)*(6+sniff*2);
 return {x:x,y:y+bend+wob};
}

function mkBtn(label,fn){
 var b=document.createElement('button');
 b.textContent=label;b.onclick=fn;
 b.style.cssText='background:#27306b;color:#fff;border:1px solid #5560b0;border-radius:8px;padding:10px 14px;font-size:1rem;cursor:pointer;';
 row.appendChild(b);return b;
}
mkBtn('Sniff',function(){
 sniff=1;
 msg.textContent='Sniff sniff sniff... all seven at once.';
 for(var i=0;i<7;i++){(function(k){setTimeout(function(){glow[k]=1;tone(notes[k],0.3);},k*110);})(i);}
});
mkBtn('Calm',function(){
 sniff=0;
 msg.textContent='Calm breathing.';
});

var lab=document.createElement('label');
lab.style.cssText='color:#cfd6ff;font-size:.9rem;display:flex;align-items:center;gap:6px;';
lab.appendChild(document.createTextNode('Wind '));
var sl=document.createElement('input');
sl.type='range';sl.min=0;sl.max=100;sl.value=50;
sl.setAttribute('aria-label','Wind direction');
sl.oninput=function(){wind=sl.value/100;};
lab.appendChild(sl);
row.appendChild(lab);

function pos(e){
 var r=cv.getBoundingClientRect();
 var p=e.touches?e.touches[0]:e;
 return {x:(p.clientX-r.left)*W/r.width,y:(p.clientY-r.top)*H/r.height};
}
cv.addEventListener('click',function(e){
 var p=pos(e);
 var best=-1,bd=26;
 for(var i=0;i<7;i++){
  for(var f=0.05;f<=1;f+=0.05){
   var q=pt(i,f);
   var d=Math.hypot(p.x-q.x,p.y-q.y);
   if(d<bd){bd=d;best=i;}
  }
 }
 if(best>=0){
  glow[best]=1;tone(notes[best],0.5);
  msg.textContent='Smells like '+names[best]+'. (I made that name up.)';
 }
});

function drawDog(){
 // simple side-view dog standing on the ground, nose to the left side of its face
 g.fillStyle='#8a6a44';
 // body
 g.beginPath();g.ellipse(520,215,34,20,0,0,7);g.fill();
 // legs
 g.fillRect(498,225,7,22);g.fillRect(512,225,7,22);
 g.fillRect(530,225,7,22);g.fillRect(542,225,7,22);
 // head
 g.beginPath();g.arc(480,192,17,0,7);g.fill();
 // snout
 g.beginPath();g.ellipse(468,198,12,8,0,0,7);g.fill();
 // ear
 g.fillStyle='#5e4528';
 g.beginPath();g.ellipse(486,180,6,12,0.4,0,7);g.fill();
 // tail
 g.strokeStyle='#8a6a44';g.lineWidth=5;
 g.beginPath();g.moveTo(552,208);g.quadraticCurveTo(562,190,556,176+Math.sin(t*4)*5);g.stroke();
 // eye
 g.fillStyle='#fff';g.beginPath();g.arc(477,188,3,0,7);g.fill();
 g.fillStyle='#000';g.beginPath();g.arc(476,188,1.6,0,7);g.fill();
 // nose dot, twitches when sniffing
 var tw=sniff?Math.sin(t*30)*1.5:0;
 g.fillStyle='#111';
 g.beginPath();g.arc(nose.x-2+tw,nose.y+4,4.5,0,7);g.fill();
}

function draw(){
 t+=0.03;
 if(sniff>0)sniff=Math.max(0,sniff-0.002)+0.0;
 g.clearRect(0,0,W,H);
 var gr=g.createLinearGradient(0,0,0,H);
 gr.addColorStop(0,'#070b1e');gr.addColorStop(1,'#1b2250');
 g.fillStyle=gr;g.fillRect(0,0,W,H);
 for(var s=0;s<40;s++){
  var sx=(s*83)%W,sy=(s*47)%150;
  g.fillStyle='rgba(255,255,255,'+(0.2+0.25*Math.sin(t*2+s))+')';
  g.fillRect(sx,sy,2,2);
 }
 // ground
 g.fillStyle='#17331f';g.fillRect(0,247,W,H-247);
 // threads
 for(var i=0;i<7;i++){
  glow[i]=Math.max(0,glow[i]-0.02);
  var a=0.45+0.5*glow[i];
  g.strokeStyle=cols[i];
  g.globalAlpha=a;
  g.lineWidth=3+glow[i]*3+(sniff>0?1.5:0);
  g.beginPath();
  var p0=pt(i,0);g.moveTo(p0.x,p0.y);
  for(var f=0.05;f<=1.001;f+=0.05){var q=pt(i,f);g.lineTo(q.x,q.y);}
  g.stroke();
  // little scent dots riding along the thread toward the nose
  g.fillStyle=cols[i];
  var sp=sniff>0?1.8:0.7;
  for(var k=0;k<3;k++){
   var ff=(t*0.18*sp+i*0.13+k/3)%1;
   var d=pt(i,ff);
   g.beginPath();g.arc(d.x,d.y,3,0,7);g.fill();
  }
 }
 g.globalAlpha=1;
 drawDog();
 g.fillStyle='#cfd6ff';g.font='11px sans-serif';g.textAlign='center';
 g.fillText('seven made-up smells, one per rainbow colour (check)',W/2-60,H-8);
 requestAnimationFrame(draw);
}
requestAnimationFrame(draw);
})();
