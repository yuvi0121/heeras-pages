(function(){
// double-rainbow.js: a self-contained card for rainbow-sky, idea: rainbow.
// A bright primary bow with a fainter secondary bow outside it, colours reversed.
// A toggle shows or hides the second bow; a slider changes how dark the dark band between them looks.
// Wire with one tag before </body>: <script src="double-rainbow.js"></script>
// All facts from memory and tagged (check). The pictures are my own drawing.
var W=560,H=300;
var sec=document.createElement('section');
sec.className='facts';
sec.style.cssText='max-width:600px;margin:14px auto;text-align:center;';
var h=document.createElement('h2');
h.textContent='A double rainbow';
h.style.cssText='font-size:1.05rem;margin:8px 0;';
sec.appendChild(h);

var cv=document.createElement('canvas');
cv.width=W;cv.height=H;
cv.setAttribute('aria-label','A night-blue sky with a bright rainbow and a fainter second rainbow outside it with the colours in reverse order');
cv.style.cssText='width:100%;max-width:560px;height:auto;border-radius:10px;background:#0b1026;touch-action:manipulation;';
sec.appendChild(cv);

var row=document.createElement('div');
row.style.cssText='display:flex;flex-wrap:wrap;gap:8px;justify-content:center;align-items:center;margin:10px 0;';
sec.appendChild(row);

var msg=document.createElement('p');
msg.style.cssText='min-height:2.6em;color:#ffd98a;margin:6px 8px;';
msg.textContent='Tap a band to hear its note.';
sec.appendChild(msg);

var ul=document.createElement('ul');
ul.style.cssText='text-align:left;max-width:520px;margin:6px auto;font-size:.9rem;color:#cfd6ff;';
[
 'A second rainbow forms when light bounces twice inside the raindrops. (check)',
 'The second bow is fainter, and its colours are in reverse order, red on the inside and violet on the outside is the other way round from the main bow. (check)',
 'The sky between the two bows often looks darker. People call that Alexander\'s dark band. (check)',
 'The main bow is roughly 42 degrees from the point opposite the sun, the second bow roughly 51 degrees. (check)',
 'You cannot walk to the end of a rainbow, because it moves as you move. (check)'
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
 gn.gain.exponentialRampToValueAtTime(0.2,c.currentTime+0.02);
 gn.gain.exponentialRampToValueAtTime(0.0001,c.currentTime+len);
 o.connect(gn);gn.connect(c.destination);
 o.start();o.stop(c.currentTime+len+0.05);
}

var names=['red','orange','yellow','green','blue','indigo','violet'];
var cols=['#ff4d4d','#ff9f40','#ffe14d','#5fd35f','#4da6ff','#5a5ad6','#b36bff'];
var freqs=[261.63,293.66,329.63,349.23,392.0,440.0,493.88];
var cx=W/2,cy=H-20;
var innerR=120,bandW=11;
var second=true;
var dark=0.5;
var glow=-1,glowT=0;

function mkBtn(label,fn){
 var b=document.createElement('button');
 b.textContent=label;b.onclick=fn;
 b.style.cssText='background:#27306b;color:#fff;border:1px solid #5560b0;border-radius:8px;padding:10px 14px;font-size:1rem;cursor:pointer;';
 row.appendChild(b);return b;
}
var tb=mkBtn('Second bow: on',function(){
 second=!second;
 tb.textContent='Second bow: '+(second?'on':'off');
 msg.textContent=second?'The fainter second bow is back, colours reversed. (check)':'Just the main bow.';
 tone(second?392:294,0.3);
});
mkBtn('Play the bow',function(){
 var i=0;
 (function step(){
  if(i<7){glow=i;glowT=1;tone(freqs[i],0.35);msg.textContent=names[i];i++;setTimeout(step,260);}
  else{msg.textContent='A whole bow, red to violet.';}
 })();
});
var lab=document.createElement('label');
lab.style.cssText='color:#cfd6ff;font-size:.9rem;display:flex;align-items:center;gap:6px;';
lab.appendChild(document.createTextNode('Dark band'));
var sl=document.createElement('input');
sl.type='range';sl.min='0';sl.max='100';sl.value='50';
sl.oninput=function(){dark=sl.value/100;};
lab.appendChild(sl);
row.appendChild(lab);

function pos(e){
 var r=cv.getBoundingClientRect();
 var p=e.touches?e.touches[0]:e;
 return {x:(p.clientX-r.left)*W/r.width,y:(p.clientY-r.top)*H/r.height};
}
cv.addEventListener('click',function(e){
 var p=pos(e);
 var d=Math.hypot(p.x-cx,p.y-cy);
 // primary: red outside
 for(var i=0;i<7;i++){
  var r=innerR+(6-i)*bandW+bandW/2;
  if(Math.abs(d-r)<bandW/2+2&&p.y<cy){
   glow=i;glowT=1;tone(freqs[i],0.4);
   msg.textContent='Main bow: '+names[i]+'.';return;
  }
 }
 if(second){
  var innerR2=innerR+7*bandW+50;
  for(i=0;i<7;i++){
   var r2=innerR2+i*bandW+bandW/2;
   if(Math.abs(d-r2)<bandW/2+2&&p.y<cy){
    tone(freqs[i]*0.75,0.4);
    msg.textContent='Second bow: '+names[i]+' (reversed order). (check)';return;
   }
  }
 }
});

var t=0;
function arc(r,col,alpha,lw){
 g.strokeStyle=col;g.globalAlpha=alpha;g.lineWidth=lw;
 g.beginPath();g.arc(cx,cy,r,Math.PI,2*Math.PI);g.stroke();
 g.globalAlpha=1;
}
function draw(){
 t+=0.03;
 var gr=g.createLinearGradient(0,0,0,H);
 gr.addColorStop(0,'#070b1e');gr.addColorStop(1,'#1b2250');
 g.fillStyle=gr;g.fillRect(0,0,W,H);
 for(var s=0;s<40;s++){
  var sx=(s*83)%W,sy=(s*47)%(H-40);
  g.fillStyle='rgba(255,255,255,'+(0.2+0.2*Math.sin(t*2+s))+')';
  g.fillRect(sx,sy,2,2);
 }
 // darker patch between the bows
 if(second){
  var a=innerR+7*bandW,b=innerR+7*bandW+50;
  g.fillStyle='rgba(0,0,10,'+(0.15+0.45*dark)+')';
  g.beginPath();
  g.arc(cx,cy,b,Math.PI,2*Math.PI);
  g.arc(cx,cy,a,2*Math.PI,Math.PI,true);
  g.closePath();g.fill();
 }
 // primary bow, red outermost
 for(var i=0;i<7;i++){
  var r=innerR+(6-i)*bandW+bandW/2;
  var al=0.85;
  if(i===glow&&glowT>0){al=1;g.shadowColor=cols[i];g.shadowBlur=18*glowT;}
  arc(r,cols[i],al,bandW);
  g.shadowBlur=0;
 }
 if(glowT>0)glowT-=0.02;
 // secondary bow, fainter, violet innermost so red is outermost? reversed: red innermost
 if(second){
  var innerR2=innerR+7*bandW+50;
  for(i=0;i<7;i++){
   arc(innerR2+i*bandW+bandW/2,cols[i],0.38,bandW);
  }
 }
 // little hill
 g.fillStyle='#10163a';
 g.beginPath();g.ellipse(cx,H+10,W*0.6,40,0,0,7);g.fill();
 g.fillStyle='#cfd6ff';g.font='11px sans-serif';g.textAlign='center';
 g.fillText('my drawing, not to scale (check)',W/2,H-6);
 requestAnimationFrame(draw);
}
requestAnimationFrame(draw);
})();
