(function(){
// bread-rainbow.js: a self-contained card for rainbow-sky, idea: Bread.
// Seven slices of bread-toast in rainbow colours, like a loaf rising into a rainbow.
// Tap a slice to toast it (it darkens a little) and hear a soft note.
// Wire with one tag before </body>: <script src="bread-rainbow.js"></script>
// Every bread fact here is from memory and tagged (check). Colours are decoration, not real bread.
var W=560,H=240;
var sec=document.createElement('section');
sec.className='facts';
sec.style.cssText='max-width:600px;margin:14px auto;text-align:center;';
var h=document.createElement('h2');
h.textContent='The rainbow loaf';
h.style.cssText='font-size:1.05rem;margin:8px 0;';
sec.appendChild(h);

var cv=document.createElement('canvas');
cv.width=W;cv.height=H;
cv.setAttribute('aria-label','Seven slices of bread standing in a rainbow arc, each tinted a different rainbow colour, tap to toast');
cv.style.cssText='width:100%;max-width:560px;height:auto;border-radius:10px;background:#1b1a30;touch-action:manipulation;';
sec.appendChild(cv);

var row=document.createElement('div');
row.style.cssText='display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:10px 0;';
sec.appendChild(row);

var msg=document.createElement('p');
msg.style.cssText='min-height:2.6em;color:#ffd98a;margin:6px 8px;';
msg.textContent='Tap a slice to toast it.';
sec.appendChild(msg);

var ul=document.createElement('ul');
ul.style.cssText='text-align:left;max-width:520px;margin:6px auto;font-size:.9rem;color:#cfd6ff;';
[
 'Bread is usually flour, water, salt and a rising ingredient like yeast or a sourdough starter. (check)',
 'Dough rises because yeast makes tiny bubbles of gas that get trapped in it. (check)',
 'Toasting browns the surface, a change cooks call the Maillard reaction. (check)',
 'Rainbow bread does exist, made with food dye, but these slices are only my drawing. (check)',
 'Some foods that people eat are not safe for dogs, so do not feed a dog bread with raisins or garlic. (check)'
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
 gn.gain.exponentialRampToValueAtTime(0.22,c.currentTime+0.02);
 gn.gain.exponentialRampToValueAtTime(0.0001,c.currentTime+len);
 o.connect(gn);gn.connect(c.destination);
 o.start();o.stop(c.currentTime+len+0.05);
}

var colors=['#ff4d4d','#ff9a3c','#ffe14d','#4dd96a','#4da6ff','#5a5ae0','#b04de0'];
var names=['Red','Orange','Yellow','Green','Blue','Indigo','Violet'];
var freqs=[261.63,293.66,329.63,392.0,440.0,523.25,587.33];
var toast=[0,0,0,0,0,0,0]; // 0..1 how toasted
var slices=[];
var cx=W/2, cy=H-20, R=190;
for(var i=0;i<7;i++){
 var a=Math.PI-(Math.PI*0.1+i*(Math.PI*0.8/6));
 slices.push({x:cx+Math.cos(a)*R,y:cy-Math.sin(a)*R*0.75,tilt:(a-Math.PI/2)*0.5});
}
var t=0;

function mkBtn(label,fn){
 var b=document.createElement('button');
 b.textContent=label;b.onclick=fn;
 b.style.cssText='background:#27306b;color:#fff;border:1px solid #5560b0;border-radius:8px;padding:10px 14px;font-size:1rem;cursor:pointer;';
 row.appendChild(b);return b;
}
var running=false;
mkBtn('Toast the loaf',function(){
 if(running)return;running=true;
 toast=[0,0,0,0,0,0,0];
 var i=0;
 (function step(){
  if(!running)return;
  if(i<7){toast[i]=0.6;tone(freqs[i],0.5);msg.textContent='Toasting the '+names[i].toLowerCase()+' slice...';i++;setTimeout(step,330);}
  else{running=false;msg.textContent='A whole rainbow of toast. (Only my drawing.)';}
 })();
});
mkBtn('Fresh again',function(){
 running=false;
 toast=[0,0,0,0,0,0,0];
 msg.textContent='Soft and fresh.';
});

function pos(e){
 var r=cv.getBoundingClientRect();
 var p=e.touches?e.touches[0]:e;
 return {x:(p.clientX-r.left)*W/r.width,y:(p.clientY-r.top)*H/r.height};
}
cv.addEventListener('click',function(e){
 var p=pos(e);
 for(var i=0;i<7;i++){
  if(Math.hypot(p.x-slices[i].x,p.y-slices[i].y)<34){
   toast[i]=Math.min(1,toast[i]+0.35);
   tone(freqs[i],0.5);
   msg.textContent=names[i]+' slice: '+(toast[i]>0.9?'a bit burnt, oops.':toast[i]>0.5?'golden toast.':'lightly toasted.');
   return;
  }
 }
});

function drawSlice(s,col,tt){
 g.save();
 g.translate(s.x,s.y);g.rotate(s.tilt);
 // crust
 g.fillStyle=mix('#a8672a','#4a2a10',tt);
 g.beginPath();
 g.moveTo(-28,22);g.lineTo(-30,-8);
 g.quadraticCurveTo(-36,-30,-14,-32);
 g.quadraticCurveTo(0,-40,14,-32);
 g.quadraticCurveTo(36,-30,30,-8);
 g.lineTo(28,22);g.closePath();g.fill();
 // crumb, tinted rainbow colour then toasted
 g.fillStyle=mix(col,'#7a4a1c',tt);
 g.globalAlpha=0.9;
 g.beginPath();
 g.moveTo(-23,17);g.lineTo(-25,-7);
 g.quadraticCurveTo(-29,-24,-11,-26);
 g.quadraticCurveTo(0,-32,11,-26);
 g.quadraticCurveTo(29,-24,25,-7);
 g.lineTo(23,17);g.closePath();g.fill();
 g.globalAlpha=1;
 // a few air holes
 g.fillStyle='rgba(0,0,0,0.12)';
 g.beginPath();g.arc(-8,-6,2.5,0,7);g.arc(7,2,2,0,7);g.arc(-4,9,1.8,0,7);g.fill();
 g.restore();
}
function hex(c){return [parseInt(c.substr(1,2),16),parseInt(c.substr(3,2),16),parseInt(c.substr(5,2),16)];}
function mix(a,b,f){
 var x=hex(a),y=hex(b);
 return 'rgb('+Math.round(x[0]+(y[0]-x[0])*f)+','+Math.round(x[1]+(y[1]-x[1])*f)+','+Math.round(x[2]+(y[2]-x[2])*f)+')';
}
function draw(){
 t+=0.03;
 g.clearRect(0,0,W,H);
 var gr=g.createLinearGradient(0,0,0,H);
 gr.addColorStop(0,'#14122a');gr.addColorStop(1,'#2a2448');
 g.fillStyle=gr;g.fillRect(0,0,W,H);
 // a faint rainbow arc behind the slices
 for(var b=0;b<7;b++){
  g.strokeStyle=colors[b];g.globalAlpha=0.18;g.lineWidth=7;
  g.beginPath();g.arc(cx,cy,R-b*8,Math.PI*1.06,Math.PI*1.94);g.stroke();
 }
 g.globalAlpha=1;
 for(var i=0;i<7;i++){
  var bob=Math.sin(t*1.5+i)*1.5;
  var s=slices[i];
  var s2={x:s.x,y:s.y+bob,tilt:s.tilt};
  drawSlice(s2,colors[i],toast[i]);
  if(toast[i]>0.5){
   // a little steam wisp
   g.strokeStyle='rgba(255,255,255,'+(0.3+0.2*Math.sin(t*3+i))+')';
   g.lineWidth=2;
   g.beginPath();
   g.moveTo(s2.x-4,s2.y-44);
   g.quadraticCurveTo(s2.x+4,s2.y-54,s2.x-2,s2.y-64);
   g.stroke();
  }
 }
 g.fillStyle='#cfd6ff';g.font='11px sans-serif';g.textAlign='center';
 g.fillText('my drawing of rainbow toast, not real bread (check)',W/2,H-6);
 requestAnimationFrame(draw);
}
requestAnimationFrame(draw);
})();
