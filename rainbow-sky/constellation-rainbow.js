(function(){
// constellation-rainbow.js: seven rainbow stars; tap in any order to draw a gradient thread.
// Self-contained. Wire with one tag before </body>: <script src="constellation-rainbow.js"></script>
// Positions and names are my own invention, NOT a real star map. (check)
var W=560,H=300;
var sec=document.createElement('section');
sec.className='facts';
sec.style.cssText='max-width:600px;margin:14px auto;text-align:center;';
var h=document.createElement('h2');
h.textContent='Draw your own constellation';
h.style.cssText='font-size:1.05rem;margin:8px 0;';
sec.appendChild(h);

var cv=document.createElement('canvas');
cv.width=W;cv.height=H;
cv.setAttribute('aria-label','Seven rainbow coloured stars on a dark sky; tap them in any order to join them with a thread');
cv.style.cssText='width:100%;max-width:560px;height:auto;border-radius:10px;background:#0b1026;touch-action:manipulation;';
sec.appendChild(cv);

var row=document.createElement('div');
row.style.cssText='display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:10px 0;';
sec.appendChild(row);

var msg=document.createElement('p');
msg.style.cssText='min-height:2.6em;color:#ffd98a;margin:6px 8px;';
msg.textContent='Tap the stars in any order to draw a shape.';
sec.appendChild(msg);

var ul=document.createElement('ul');
ul.style.cssText='text-align:left;max-width:520px;margin:6px auto;font-size:.9rem;color:#cfd6ff;';
[
 'A constellation is a pattern people drew by joining stars; the stars in it are often very far apart in space. (check)',
 'Different cultures joined the same stars into different pictures. (check)',
 'There are 88 official constellations. (check)',
 'My seven stars and the names I give are invented, not real constellations. (check)',
 'Dogs probably do not see star patterns the way people do. (check)'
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
 o.type='sine';o.frequency.value=f;
 gn.gain.setValueAtTime(0.0001,c.currentTime);
 gn.gain.exponentialRampToValueAtTime(0.22,c.currentTime+0.02);
 gn.gain.exponentialRampToValueAtTime(0.0001,c.currentTime+len);
 o.connect(gn);gn.connect(c.destination);
 o.start();o.stop(c.currentTime+len+0.05);
}

var cols=['#ff3b3b','#ff9b2f','#ffe433','#46d86b','#3aa0ff','#5a58e0','#b45ae0'];
var freqs=[261.63,293.66,329.63,349.23,392.0,440.0,493.88];
var stars=[
 {x:80,y:200},{x:150,y:90},{x:240,y:150},{x:300,y:60},
 {x:370,y:170},{x:450,y:90},{x:495,y:225}
];
var path=[];
var t=0;
var playing=false;

function mkBtn(label,fn){
 var b=document.createElement('button');
 b.textContent=label;b.onclick=fn;
 b.style.cssText='background:#27306b;color:#fff;border:1px solid #5560b0;border-radius:8px;padding:10px 14px;font-size:1rem;cursor:pointer;';
 row.appendChild(b);return b;
}

var nameA=['The Sleepy','The Wagging','The Muddy','The Brave','The Curious','The Toasted','The Little'];
var nameB=['Bone','Kite','Hill','Loaf','Ladder','Puddle','Tail'];
function makeName(){
 var s=0;
 for(var i=0;i<path.length;i++)s+=(path[i]+1)*(i+3);
 return nameA[s%nameA.length]+' '+nameB[(s*3+path.length)%nameB.length];
}

mkBtn('Name it',function(){
 if(path.length<2){msg.textContent='Join at least two stars first.';return;}
 msg.textContent='I call it: '+makeName()+' (my invention).';
});
mkBtn('Play it',function(){
 if(!path.length){msg.textContent='Nothing drawn yet.';return;}
 if(playing)return;playing=true;
 var i=0;
 (function step(){
  if(i<path.length){tone(freqs[path[i]],0.45);i++;setTimeout(step,420);}
  else playing=false;
 })();
});
mkBtn('Undo',function(){
 path.pop();
 msg.textContent=path.length?'Undone. '+path.length+' star(s) joined.':'Cleared back to the start.';
});
mkBtn('Clear',function(){
 path=[];msg.textContent='Clear sky. Tap the stars to start again.';
});

function pos(e){
 var r=cv.getBoundingClientRect();
 return {x:(e.clientX-r.left)*W/r.width,y:(e.clientY-r.top)*H/r.height};
}
cv.addEventListener('click',function(e){
 var p=pos(e);
 var best=-1,bd=26;
 for(var i=0;i<stars.length;i++){
  var d=Math.hypot(p.x-stars[i].x,p.y-stars[i].y);
  if(d<bd){bd=d;best=i;}
 }
 if(best<0)return;
 if(path.length&&path[path.length-1]===best){msg.textContent='That star is already the last one.';return;}
 path.push(best);
 tone(freqs[best],0.5);
 msg.textContent=path.length+' star(s) joined.';
});

function draw(){
 t+=0.03;
 g.clearRect(0,0,W,H);
 var gr=g.createLinearGradient(0,0,0,H);
 gr.addColorStop(0,'#070b1e');gr.addColorStop(1,'#1b2250');
 g.fillStyle=gr;g.fillRect(0,0,W,H);
 for(var s=0;s<45;s++){
  var sx=(s*83)%W,sy=(s*47)%H;
  g.fillStyle='rgba(255,255,255,'+(0.2+0.25*Math.sin(t*2+s))+')';
  g.fillRect(sx,sy,2,2);
 }
 // thread
 for(var i=0;i<path.length-1;i++){
  var a=stars[path[i]],b=stars[path[i+1]];
  var lg=g.createLinearGradient(a.x,a.y,b.x,b.y);
  lg.addColorStop(0,cols[path[i]]);lg.addColorStop(1,cols[path[i+1]]);
  g.strokeStyle=lg;g.lineWidth=3;
  g.beginPath();g.moveTo(a.x,a.y);g.lineTo(b.x,b.y);g.stroke();
 }
 // stars
 for(i=0;i<stars.length;i++){
  var st=stars[i];
  var used=path.indexOf(i)>=0;
  var pulse=used?1+0.15*Math.sin(t*3+i):1;
  g.save();
  g.shadowColor=cols[i];g.shadowBlur=used?18:8;
  g.fillStyle=cols[i];
  g.globalAlpha=used?1:0.65;
  g.beginPath();g.arc(st.x,st.y,9*pulse,0,Math.PI*2);g.fill();
  g.restore();
 }
 // order numbers
 g.fillStyle='#fff';g.font='12px sans-serif';g.textAlign='center';
 for(i=0;i<path.length;i++){
  var q=stars[path[i]];
  g.fillText(String(i+1),q.x+14,q.y-12);
 }
 requestAnimationFrame(draw);
}
draw();
})();
