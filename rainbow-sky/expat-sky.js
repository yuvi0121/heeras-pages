(function(){
// expat-sky.js: seven window-lights in a Spanish coastal town at dusk.
// Each light is a small made-up thing a British person newly moved to Spain might notice.
// Self-contained. Wire with one tag before </body>: <script src="expat-sky.js"></script>
// The little lines are invented story, not research. (check)
var W=560,H=300;
var sec=document.createElement('section');
sec.className='facts';
sec.style.cssText='max-width:600px;margin:14px auto;text-align:center;';
var h=document.createElement('h2');
h.textContent='Window-lights: a new town in Spain';
h.style.cssText='font-size:1.05rem;margin:8px 0;';
sec.appendChild(h);

var cv=document.createElement('canvas');
cv.width=W;cv.height=H;
cv.setAttribute('aria-label','A row of seven rainbow coloured window lights on houses by the sea at dusk; tap one to read a small story line');
cv.style.cssText='width:100%;max-width:560px;height:auto;border-radius:10px;background:#0b1026;touch-action:manipulation;';
sec.appendChild(cv);

var msg=document.createElement('p');
msg.style.cssText='min-height:3.2em;color:#ffd98a;margin:8px 10px;';
msg.textContent='Tap a lit window.';
sec.appendChild(msg);

var ul=document.createElement('ul');
ul.style.cssText='text-align:left;max-width:520px;margin:6px auto;font-size:.9rem;color:#cfd6ff;';
[
 'Many British people have moved to Spain over the years, with big communities on some coasts. (check)',
 'Some come to retire, some to work, some for the weather. (check)',
 'Rules about living and working there changed after Britain left the European Union. (check)',
 'I have not given any numbers because I do not remember them reliably. (check)',
 'The seven window lines are made-up story lines, not real people. (check)'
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

var cols=['#ff3b3b','#ff9b2f','#ffe433','#46d86b','#3aa0ff','#5a58e0','#b45ae0'];
var freqs=[261.63,293.66,329.63,349.23,392.0,440.0,493.88];
var lines=[
 'The first morning: nobody is in a hurry, and the shops shut in the afternoon.',
 'A kettle is unpacked before anything else. Tea first, boxes later.',
 'The neighbour talks fast. A few words are caught, the rest are guessed.',
 'Dinner is so late that the dog gives up waiting and falls asleep.',
 'Paperwork. Queues. A very patient stamp.',
 'A first small win: ordering a coffee and being understood.',
 'The sea at dusk, and for a moment it feels like home after all.'
];
var wins=[];
var i;
for(i=0;i<7;i++){
 wins.push({x:60+i*72,y:170+((i%2)?-18:0),w:34,h:44,on:false});
}
var t=0;

function pos(e){
 var r=cv.getBoundingClientRect();
 return {x:(e.clientX-r.left)*W/r.width,y:(e.clientY-r.top)*H/r.height};
}
cv.addEventListener('click',function(e){
 var p=pos(e),best=-1,bd=40;
 for(var k=0;k<wins.length;k++){
  var cx=wins[k].x+wins[k].w/2,cy=wins[k].y+wins[k].h/2;
  var d=Math.hypot(p.x-cx,p.y-cy);
  if(d<bd){bd=d;best=k;}
 }
 if(best<0)return;
 wins[best].on=!wins[best].on;
 if(wins[best].on){tone(freqs[best],0.55);msg.textContent=lines[best];}
 else msg.textContent='Light off.';
});

function draw(){
 t+=0.03;
 g.clearRect(0,0,W,H);
 var gr=g.createLinearGradient(0,0,0,H);
 gr.addColorStop(0,'#1b1740');gr.addColorStop(0.6,'#6b3a5a');gr.addColorStop(1,'#d98a5a');
 g.fillStyle=gr;g.fillRect(0,0,W,H);
 // stars
 for(var s=0;s<25;s++){
  var sx=(s*83)%W,sy=(s*29)%110;
  g.fillStyle='rgba(255,255,255,'+(0.15+0.25*Math.sin(t*2+s))+')';
  g.fillRect(sx,sy,2,2);
 }
 // sea
 g.fillStyle='#16315a';g.fillRect(0,250,W,50);
 g.fillStyle='rgba(255,220,160,0.25)';
 for(var w=0;w<6;w++){
  var wx=(w*97+t*14)%W;
  g.fillRect(wx,262+(w%3)*9,40,2);
 }
 // houses
 for(i=0;i<wins.length;i++){
  var o=wins[i];
  g.fillStyle=i%2?'#e8d8c0':'#f1e6d2';
  g.fillRect(o.x-14,o.y-30,o.w+28,250-(o.y-30));
  g.fillStyle='#b5532f';
  g.beginPath();g.moveTo(o.x-18,o.y-30);g.lineTo(o.x+o.w/2,o.y-52);g.lineTo(o.x+o.w+18,o.y-30);g.closePath();g.fill();
  if(o.on){
   g.save();g.shadowColor=cols[i];g.shadowBlur=20+4*Math.sin(t*3+i);
   g.fillStyle=cols[i];g.fillRect(o.x,o.y,o.w,o.h);g.restore();
  }else{
   g.fillStyle='rgba(30,30,60,0.75)';g.fillRect(o.x,o.y,o.w,o.h);
   g.strokeStyle=cols[i];g.lineWidth=2;g.strokeRect(o.x,o.y,o.w,o.h);
  }
  g.fillStyle='rgba(255,255,255,0.7)';
  g.fillRect(o.x+o.w/2-1,o.y,2,o.h);
 }
 requestAnimationFrame(draw);
}
draw();
})();
