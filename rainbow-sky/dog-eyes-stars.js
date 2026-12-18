(function(){
// dog-eyes-stars.js: a self-contained card for rainbow-sky.
// Shows the seven rainbow colours as people see them next to a rough guess
// at how a dog might see them. The dog colours are only my guess. (check)
// Wire with one tag before </body>: <script src="dog-eyes-stars.js"></script>
var W=560,H=250;
var cols=[
 {n:'red',p:'#ff3b3b',d:'#8a7a2a',f:261.63},
 {n:'orange',p:'#ff9a2e',d:'#a38c33',f:293.66},
 {n:'yellow',p:'#ffe94a',d:'#d9c860',f:329.63},
 {n:'green',p:'#4cd964',d:'#b3a65a',f:392.0},
 {n:'blue',p:'#3d8bff',d:'#4a6bd0',f:440.0},
 {n:'indigo',p:'#4b3fd0',d:'#3a4aa8',f:493.88},
 {n:'violet',p:'#a64bd9',d:'#4a5fb0',f:523.25}
];
var sec=document.createElement('section');
sec.className='facts';
sec.style.cssText='max-width:600px;margin:14px auto;text-align:center;';
var h=document.createElement('h2');
h.textContent='Two ways to see seven stars';
h.style.cssText='font-size:1.05rem;margin:8px 0;';
sec.appendChild(h);

var cv=document.createElement('canvas');
cv.width=W;cv.height=H;
cv.setAttribute('aria-label','Seven stars drawn twice: top row in rainbow colours as people see them, bottom row in a dull yellow and blue guess at how a dog sees them');
cv.style.cssText='width:100%;max-width:560px;height:auto;border-radius:10px;background:#0b1026;touch-action:manipulation;';
sec.appendChild(cv);

var row=document.createElement('div');
row.style.cssText='display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:10px 0;';
sec.appendChild(row);

var msg=document.createElement('p');
msg.style.cssText='min-height:2.6em;color:#ffd98a;margin:6px 8px;';
msg.textContent='Tap a star in either row to hear it.';
sec.appendChild(msg);

var ul=document.createElement('ul');
ul.style.cssText='text-align:left;max-width:520px;margin:6px auto;font-size:.9rem;color:#cfd6ff;';
[
 'Dogs are thought to have two kinds of colour-sensing cells in the eye where people have three. (check)',
 'That probably makes red and green hard to tell apart for a dog. (check)',
 'My bottom row of colours is a guess, not a measurement. (check)',
 'Dogs may see better in dim light than people do. (check)'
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

var glow=[0,0,0,0,0,0,0,0,0,0,0,0,0,0]; // 0-6 people row, 7-13 dog row
var sx=function(i){return 55+i*75;};
var ry=[85,190];

function btn(label,fn){
 var b=document.createElement('button');
 b.textContent=label;b.onclick=fn;
 b.style.cssText='background:#27306b;color:#fff;border:1px solid #5560b0;border-radius:8px;padding:10px 14px;font-size:1rem;cursor:pointer;';
 row.appendChild(b);return b;
}
btn('Light both rows',function(){
 var i=0;
 (function step(){
  if(i<7){glow[i]=1;glow[7+i]=1;tone(cols[i].f,0.4);msg.textContent='Both rows: '+cols[i].n+'.';i++;setTimeout(step,300);}
  else msg.textContent='Same seven notes, two ways of looking. (My guess for the dog row.)';
 })();
});
btn('Lights out',function(){
 for(var i=0;i<14;i++)glow[i]=0;
 msg.textContent='Lights out.';
});

function pos(e){
 var r=cv.getBoundingClientRect();
 var p=e.touches?e.touches[0]:e;
 return {x:(p.clientX-r.left)*W/r.width,y:(p.clientY-r.top)*H/r.height};
}
cv.addEventListener('click',function(e){
 var p=pos(e);
 for(var r=0;r<2;r++){
  for(var i=0;i<7;i++){
   if(Math.hypot(p.x-sx(i),p.y-ry[r])<30){
    glow[r*7+i]=1;
    tone(cols[i].f,0.5);
    msg.textContent=(r?'Dog guess: ':'Person: ')+cols[i].n+'.';
    return;
   }
  }
 }
});

function star(x,y,color,k){
 if(k>0.05){g.shadowColor=color;g.shadowBlur=22*k;}
 g.fillStyle=color;
 g.beginPath();g.arc(x,y,12+6*k,0,7);g.fill();
 g.shadowBlur=0;
}
function draw(){
 g.clearRect(0,0,W,H);
 var gr=g.createLinearGradient(0,0,0,H);
 gr.addColorStop(0,'#070b1e');gr.addColorStop(1,'#1b2250');
 g.fillStyle=gr;g.fillRect(0,0,W,H);
 g.fillStyle='#cfd6ff';g.font='13px sans-serif';g.textAlign='left';
 g.fillText('as a person sees it',10,28);
 g.fillText('a guess at a dog (check)',10,133);
 for(var r=0;r<2;r++){
  for(var i=0;i<7;i++){
   var k=glow[r*7+i];
   var base=r?cols[i].d:cols[i].p;
   g.globalAlpha=0.45+0.55*k;
   star(sx(i),ry[r],base,k);
   g.globalAlpha=1;
   g.fillStyle='#cfd6ff';g.font='11px sans-serif';g.textAlign='center';
   g.fillText(cols[i].n,sx(i),ry[r]+32);
   glow[r*7+i]=Math.max(0,k-0.012);
  }
 }
 requestAnimationFrame(draw);
}
requestAnimationFrame(draw);
})();
