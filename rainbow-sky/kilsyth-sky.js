(function(){
// kilsyth-sky.js: a small card for rainbow-sky about the Battle of Kilsyth.
// Self-contained. Wire with one tag before </body>: <script src="kilsyth-sky.js"></script>
// All history lines are from memory and tagged (check). The seven lights are a made-up story, not a map.
var W=560,H=300;
var sec=document.createElement('section');
sec.className='facts';
sec.style.cssText='max-width:600px;margin:14px auto;text-align:center;';
var h=document.createElement('h2');
h.textContent='Kilsyth: seven campfires on a hillside';
h.style.cssText='font-size:1.05rem;margin:8px 0;';
sec.appendChild(h);

var cv=document.createElement('canvas');
cv.width=W;cv.height=H;
cv.setAttribute('aria-label','Dark hills at night with seven rainbow-coloured campfires on a slope');
cv.style.cssText='width:100%;max-width:560px;height:auto;border-radius:10px;background:#0b1026;touch-action:manipulation;';
sec.appendChild(cv);

var row=document.createElement('div');
row.style.cssText='display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:10px 0;';
sec.appendChild(row);

var msg=document.createElement('p');
msg.style.cssText='min-height:3.2em;color:#ffd98a;margin:6px 8px;';
msg.textContent='Tap a campfire to light it and hear it.';
sec.appendChild(msg);

var ul=document.createElement('ul');
ul.style.cssText='text-align:left;max-width:520px;margin:6px auto;font-size:.9rem;color:#cfd6ff;';
[
 'The Battle of Kilsyth is usually dated to August 1645, during the Wars of the Three Kingdoms. (check)',
 'It is usually described as a victory for the Royalist army led by the Marquis of Montrose over a Covenanter army. (check)',
 'Kilsyth is in North Lanarkshire, Scotland, near Colzium, which is often named in connection with the battle. (check)',
 'Many details, such as numbers of soldiers and losses, differ between accounts. (check)',
 'My seven campfires and their lines are a made-up story to tap on, NOT real soldiers or a map of the battle. (check)'
].forEach(function(t){var li=document.createElement('li');li.textContent=t;ul.appendChild(li);});
sec.appendChild(ul);

var all=document.querySelectorAll('.facts');
if(all.length&&all[all.length-1]!==sec)all[all.length-1].parentNode.insertBefore(sec,all[all.length-1].nextSibling);
else document.body.appendChild(sec);

var g=cv.getContext('2d');
var ac=null;
function audio(){
 if(!ac){var C=window.AudioContext||window.webkitAudioContext;if(C)ac=new C();}
 if(ac&&ac.state==='suspended')ac.resume();
 return ac;
}
function beep(f){
 var a=audio();if(!a)return;
 var o=a.createOscillator(),gn=a.createGain();
 o.type='triangle';o.frequency.value=f;
 gn.gain.setValueAtTime(0.0001,a.currentTime);
 gn.gain.exponentialRampToValueAtTime(0.25,a.currentTime+0.02);
 gn.gain.exponentialRampToValueAtTime(0.0001,a.currentTime+0.7);
 o.connect(gn);gn.connect(a.destination);
 o.start();o.stop(a.currentTime+0.75);
}

var cols=['#ff4d4d','#ff9a3d','#ffe14d','#5fd86a','#4dc3ff','#6a6aff','#c06aff'];
var notes=[262,294,330,349,392,440,494];
var lines=[
 'Red fire: someone burns a hat to keep warm, and nobody asks whose it was. (invented)',
 'Orange fire: a drummer practises quietly so as not to wake the hill. (invented)',
 'Yellow fire: a cook argues with a pot about whether it is soup yet. (invented)',
 'Green fire: a boy counts the stars and loses count at fourteen. (invented)',
 'Blue fire: two sentries share one apple and one rumour. (invented)',
 'Indigo fire: an old horse stands very still and seems to think about the morning. (invented)',
 'Violet fire: a dog watches the far hill and wags once, for no reason. (invented)'
];
var pts=[[70,235],[135,205],[200,225],[275,190],[345,220],[420,195],[490,230]];
var lit=[false,false,false,false,false,false,false];
var flick=0;

function draw(t){
 g.clearRect(0,0,W,H);
 var bg=g.createLinearGradient(0,0,0,H);
 bg.addColorStop(0,'#070b1e');bg.addColorStop(1,'#1a2240');
 g.fillStyle=bg;g.fillRect(0,0,W,H);
 // stars
 g.fillStyle='rgba(255,255,255,0.7)';
 for(var i=0;i<40;i++){
 var sx=(i*97)%W,sy=(i*53)%110;
 g.fillRect(sx,sy,1.5,1.5);
 }
 // hills
 g.fillStyle='#0f1a2a';
 g.beginPath();g.moveTo(0,H);g.lineTo(0,200);
 g.quadraticCurveTo(140,150,280,190);
 g.quadraticCurveTo(420,160,W,185);
 g.lineTo(W,H);g.closePath();g.fill();
 g.fillStyle='#0a1220';
 g.beginPath();g.moveTo(0,H);g.lineTo(0,250);
 g.quadraticCurveTo(200,215,360,250);
 g.quadraticCurveTo(480,235,W,255);
 g.lineTo(W,H);g.closePath();g.fill();
 // fires
 for(var k=0;k<7;k++){
 var x=pts[k][0],y=pts[k][1];
 if(lit[k]){
 var fl=Math.sin(t/120+k*1.7)*2;
 var gr=g.createRadialGradient(x,y,2,x,y,38);
 gr.addColorStop(0,cols[k]);gr.addColorStop(1,'rgba(0,0,0,0)');
 g.fillStyle=gr;g.beginPath();g.arc(x,y,38,0,6.2832);g.fill();
 g.fillStyle=cols[k];
 g.beginPath();g.moveTo(x-8,y+6);
 g.quadraticCurveTo(x-6,y-8+fl,x,y-18+fl);
 g.quadraticCurveTo(x+6,y-8+fl,x+8,y+6);
 g.closePath();g.fill();
 }else{
 g.strokeStyle='rgba(255,255,255,0.35)';g.lineWidth=2;
 g.beginPath();g.arc(x,y,9,0,6.2832);g.stroke();
 }
 g.fillStyle='#3a2a1a';
 g.fillRect(x-9,y+7,18,4);
 }
}
function loop(t){draw(t);requestAnimationFrame(loop);}
requestAnimationFrame(loop);

function light(i){
 lit[i]=true;beep(notes[i]);
 msg.textContent=lines[i];
}
cv.addEventListener('pointerdown',function(e){
 var r=cv.getBoundingClientRect();
 var x=(e.clientX-r.left)*W/r.width,y=(e.clientY-r.top)*H/r.height;
 var best=-1,bd=1e9;
 for(var i=0;i<7;i++){
 var dx=x-pts[i][0],dy=y-pts[i][1],d=dx*dx+dy*dy;
 if(d<bd){bd=d;best=i;}
 }
 if(best>=0&&bd<36*36)light(best);
});

function btn(label,fn){
 var b=document.createElement('button');
 b.textContent=label;b.type='button';
 b.style.cssText='padding:8px 14px;border-radius:8px;border:1px solid #556;background:#1c2448;color:#fff;font-size:.95rem;';
 b.addEventListener('click',fn);
 row.appendChild(b);
}
var running=false;
btn('Light the hillside',function(){
 if(running)return;running=true;
 var i=0;
 (function step(){
 if(i>=7){running=false;return;}
 light(i);i++;
 setTimeout(step,550);
 })();
});
btn('Fires out',function(){
 for(var i=0;i<7;i++)lit[i]=false;
 msg.textContent='Tap a campfire to light it and hear it.';
});
})();
