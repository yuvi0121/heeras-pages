(function(){
// bone-sky.js: a small card for rainbow-sky about bone.
// Self-contained. Wire with one tag before </body>: <script src="bone-sky.js"></script>
// Seven rainbow-coloured stars sit along a drawn bone. Tap a star to hear a note and read a line.
// All bone facts are from memory and tagged (check). The star-bone is a drawing, not an anatomy diagram.
var W=560,H=260;
var COLS=['#ff4d4d','#ff9a3c','#ffe14d','#5fd35f','#4da6ff','#6a5cff','#c45cff'];
var FREQ=[261.63,293.66,329.63,349.23,392.0,440.0,493.88];
var LINES=[
 'Red: a dog buries a bone, then forgets where (a story, not a study).',
 'Orange: a bone smells of warm marrow to a dog nose (check).',
 'Yellow: the long middle part is called the shaft (check).',
 'Green: the knobbly ends of a bone are for joints (check).',
 'Blue: bone is alive and slowly renews itself (check).',
 'Indigo: marrow inside makes blood cells (check).',
 'Violet: a baby has more bones than a grown-up, some join later (check).'
];
var sec=document.createElement('section');
sec.className='facts';
sec.style.cssText='max-width:600px;margin:14px auto;text-align:center;';
var h=document.createElement('h2');
h.textContent='Bone: seven stars along a bone';
h.style.cssText='font-size:1.1em;margin:6px 0;';
sec.appendChild(h);
var cv=document.createElement('canvas');
cv.width=W;cv.height=H;
cv.style.cssText='width:100%;max-width:560px;height:auto;background:#0b1026;border-radius:10px;touch-action:manipulation;';
sec.appendChild(cv);
var line=document.createElement('p');
line.style.cssText='min-height:2.6em;margin:8px 6px;';
line.textContent='Tap a star on the bone.';
sec.appendChild(line);
var row=document.createElement('div');
row.style.cssText='display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin:6px 0;';
function btn(t,f){var b=document.createElement('button');b.textContent=t;b.style.cssText='padding:8px 14px;border-radius:8px;border:1px solid #888;cursor:pointer;';b.addEventListener('click',f);row.appendChild(b);return b;}
sec.appendChild(row);
var note=document.createElement('p');
note.style.cssText='font-size:0.85em;opacity:0.8;margin:6px;';
note.textContent='The stars and lines are made up, a small story. The bone facts below are from memory and unchecked.';
sec.appendChild(note);
var ul=document.createElement('ul');
ul.style.cssText='text-align:left;max-width:520px;margin:6px auto;font-size:0.9em;';
['An adult human is often said to have 206 bones (check).','Bone is mostly a mineral called calcium phosphate plus a flexible protein (check).','The thigh bone, the femur, is usually the longest bone in the body (check).','Dogs can have a different number of bones depending on tail length (check).','Cooked bones can splinter, so dogs should not get them (check).'].forEach(function(t){var li=document.createElement('li');li.textContent=t;ul.appendChild(li);});
sec.appendChild(ul);
var anchor=null,all=document.querySelectorAll('.facts');
if(all.length)anchor=all[all.length-1];
if(anchor&&anchor.parentNode)anchor.parentNode.insertBefore(sec,anchor.nextSibling);else document.body.appendChild(sec);
var ctx=cv.getContext('2d');
var lit=[0,0,0,0,0,0,0];
var stars=[];
for(var i=0;i<7;i++){stars.push({x:90+i*063.3-i*3.3,y:H/2+Math.sin(i*0.9)*14});}
stars=[];
for(var j=0;j<7;j++){stars.push({x:110+j*57,y:H/2+Math.sin(j*0.9)*12});}
var ac=null;
function tone(f){
 try{
  if(!ac){var C=window.AudioContext||window.webkitAudioContext;if(!C)return;ac=new C();}
  if(ac.state==='suspended')ac.resume();
  var o=ac.createOscillator(),g=ac.createGain();
  o.type='triangle';o.frequency.value=f;
  g.gain.setValueAtTime(0.0001,ac.currentTime);
  g.gain.exponentialRampToValueAtTime(0.25,ac.currentTime+0.02);
  g.gain.exponentialRampToValueAtTime(0.0001,ac.currentTime+0.7);
  o.connect(g);g.connect(ac.destination);
  o.start();o.stop(ac.currentTime+0.75);
 }catch(e){}
}
function drawBone(){
 var y=H/2,x0=70,x1=W-70;
 ctx.fillStyle='#e9e4d4';
 ctx.strokeStyle='#bdb6a0';ctx.lineWidth=2;
 // shaft
 ctx.beginPath();
 ctx.moveTo(x0+10,y-16);
 ctx.quadraticCurveTo((x0+x1)/2,y-24,x1-10,y-16);
 ctx.lineTo(x1-10,y+16);
 ctx.quadraticCurveTo((x0+x1)/2,y+24,x0+10,y+16);
 ctx.closePath();ctx.fill();ctx.stroke();
 // knobs
 [[x0,-1],[x1,1]].forEach(function(e){
  var cx=e[0];
  [[-16],[16]].forEach(function(d){
   ctx.beginPath();ctx.arc(cx,y+d[0],17,0,Math.PI*2);ctx.fill();ctx.stroke();
  });
  ctx.beginPath();ctx.arc(cx+(e[1]*-6),y,12,0,Math.PI*2);ctx.fill();
 });
}
function draw(){
 ctx.clearRect(0,0,W,H);
 ctx.fillStyle='#0b1026';ctx.fillRect(0,0,W,H);
 // faint background stars
 for(var s=0;s<30;s++){
  var sx=(s*97)%W,sy=(s*53)%H;
  ctx.fillStyle='rgba(255,255,255,0.35)';
  ctx.fillRect(sx,sy,2,2);
 }
 ctx.globalAlpha=0.9;
 drawBone();
 ctx.globalAlpha=1;
 for(var i=0;i<7;i++){
  var st=stars[i],on=lit[i]>0;
  ctx.save();
  if(on){ctx.shadowColor=COLS[i];ctx.shadowBlur=26*lit[i];}
  ctx.fillStyle=COLS[i];
  ctx.globalAlpha=0.35+0.65*lit[i];
  ctx.beginPath();ctx.arc(st.x,st.y,on?13:9,0,Math.PI*2);ctx.fill();
  ctx.restore();
  ctx.fillStyle='#222';
  ctx.font='11px sans-serif';ctx.textAlign='center';
  ctx.fillText(String(i+1),st.x,st.y+4);
 }
}
function frame(){
 var again=false;
 for(var i=0;i<7;i++){if(lit[i]>0){lit[i]-=0.012;if(lit[i]<0)lit[i]=0;if(lit[i]>0)again=true;}}
 draw();
 if(again)requestAnimationFrame(frame);
}
function light(i){
 lit[i]=1;tone(FREQ[i]);line.textContent=LINES[i];
 requestAnimationFrame(frame);
}
cv.addEventListener('click',function(ev){
 var r=cv.getBoundingClientRect();
 var x=(ev.clientX-r.left)*W/r.width,y=(ev.clientY-r.top)*H/r.height;
 var best=-1,bd=1e9;
 for(var i=0;i<7;i++){var dx=stars[i].x-x,dy=stars[i].y-y,d=dx*dx+dy*dy;if(d<bd){bd=d;best=i;}}
 if(best>=0&&bd<32*32)light(best);
});
var running=false;
btn('Rattle the bone',function(){
 if(running)return;running=true;
 var i=0;
 (function step(){
  if(i>=7){running=false;return;}
  light(i);i++;setTimeout(step,420);
 })();
});
btn('Bone out',function(){
 for(var i=0;i<7;i++)lit[i]=0;
 line.textContent='Tap a star on the bone.';
 draw();
});
draw();
})();
