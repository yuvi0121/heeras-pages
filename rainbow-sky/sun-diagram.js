(function(){
// sun-diagram.js: a small 'sun behind you' diagram card for rainbow-sky.
// Self-contained. Wire with one tag before </body>: <script src="sun-diagram.js"></script>
// It builds its own section after the facts list (or at the end of body).
var W=560,H=250;
var sec=document.createElement('section');
sec.className='facts';
sec.style.cssText='max-width:600px;margin:14px auto;text-align:center;';
var h=document.createElement('h2');
h.textContent='Where do I stand? (sun behind you)';
h.style.cssText='font-size:1.05rem;margin:8px 0;';
sec.appendChild(h);

var cv=document.createElement('canvas');
cv.width=W;cv.height=H;
cv.setAttribute('aria-label','Side view diagram: sun behind a dog, rain cloud in front, rainbow between');
cv.style.cssText='width:100%;max-width:560px;height:auto;border-radius:10px;background:#0b1026;touch-action:manipulation;';
sec.appendChild(cv);

var row=document.createElement('div');
row.style.cssText='display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:10px 0;';
sec.appendChild(row);

var msg=document.createElement('p');
msg.style.cssText='min-height:2.6em;color:#ffd98a;margin:6px 8px;';
sec.appendChild(msg);

var note=document.createElement('p');
note.style.cssText='font-size:.85rem;color:#aab4e0;margin:4px 8px 10px;';
note.textContent='Angles are from what I remember, not measured. (check)';
sec.appendChild(note);

var anchor=document.querySelector('.facts');
if(anchor&&anchor.parentNode)anchor.parentNode.insertBefore(sec,anchor.nextSibling);
else document.body.appendChild(sec);

var g=cv.getContext('2d');
var state={ sunLow:true, dogFlip:false, t:0 };

function mkBtn(label,fn){
 var b=document.createElement('button');
 b.textContent=label;
 b.onclick=fn;
 b.style.cssText='background:#27306b;color:#fff;border:1px solid #5560b0;border-radius:8px;padding:10px 14px;font-size:1rem;cursor:pointer;';
 row.appendChild(b);
 return b;
}
var b1=mkBtn('Sun: low',function(){
 state.sunLow=!state.sunLow;
 b1.textContent='Sun: '+(state.sunLow?'low':'high');
 update();
});
var b2=mkBtn('Dog faces: rain',function(){
 state.dogFlip=!state.dogFlip;
 b2.textContent='Dog faces: '+(state.dogFlip?'the sun':'rain');
 update();
});

function update(){
 if(state.dogFlip){
  msg.textContent='Facing the sun: no rainbow on your side. The light has to come from behind you. (check)';
 }else if(!state.sunLow){
  msg.textContent='Sun too high: the bow sinks below the horizon, so you would need to be up on a hill or plane. (check)';
 }else{
  msg.textContent='Sun low behind you, rain ahead: a rainbow can show, centred roughly 42 degrees from the spot opposite the sun. (check)';
 }
}
update();

function draw(){
 state.t+=0.03;
 g.clearRect(0,0,W,H);
 var gr=g.createLinearGradient(0,0,0,H);
 gr.addColorStop(0,'#101a46');gr.addColorStop(1,'#26307a');
 g.fillStyle=gr;g.fillRect(0,0,W,H);
 // ground
 g.fillStyle='#17331f';g.fillRect(0,H-40,W,40);
 // sun on the left
 var sx=50, sy=state.sunLow?H-70:60;
 var sg=g.createRadialGradient(sx,sy,4,sx,sy,40);
 sg.addColorStop(0,'rgba(255,240,170,1)');sg.addColorStop(1,'rgba(255,240,170,0)');
 g.fillStyle=sg;g.fillRect(sx-45,sy-45,90,90);
 g.fillStyle='#ffe98a';g.beginPath();g.arc(sx,sy,13,0,7);g.fill();
 // rain cloud on the right
 var cx=W-130, cy=60;
 g.fillStyle='#5a6490';
 [[0,0,34],[34,6,28],[-34,8,26],[10,-14,26]].forEach(function(c){
  g.beginPath();g.arc(cx+c[0],cy+c[1],c[2],0,7);g.fill();
 });
 g.strokeStyle='rgba(170,200,255,0.7)';g.lineWidth=1.4;
 for(var i=0;i<14;i++){
  var rx=cx-50+i*8, ry=cy+40+((state.t*60+i*17)%100);
  g.beginPath();g.moveTo(rx,ry);g.lineTo(rx-2,ry+8);g.stroke();
 }
 // dog in the middle: a simple body, head, ears and tail
 var dx=W/2-30, dy=H-52;
 var facing=state.dogFlip?-1:1; // 1 means faces right (toward rain)
 g.save();g.translate(dx,dy);g.scale(facing,1);
 g.fillStyle='#c98a4b';
 g.fillRect(-22,-20,36,18);
 g.beginPath();g.arc(20,-24,11,0,7);g.fill();
 g.fillStyle='#8a5a2c';
 g.beginPath();g.moveTo(16,-34);g.lineTo(21,-44);g.lineTo(24,-33);g.fill();
 g.fillRect(-18,-3,5,14);g.fillRect(6,-3,5,14);
 g.strokeStyle='#c98a4b';g.lineWidth=4;
 g.beginPath();g.moveTo(-22,-18);g.lineTo(-34,-28-Math.sin(state.t*5)*3);g.stroke();
 g.fillStyle='#111';g.beginPath();g.arc(24,-26,1.8,0,7);g.fill();
 g.restore();
 // sunlight ray from sun toward the dog's back
 g.strokeStyle='rgba(255,233,138,0.5)';g.lineWidth=2;g.setLineDash([6,5]);
 g.beginPath();g.moveTo(sx+16,sy);g.lineTo(dx-26*facing,dy-14);g.stroke();
 g.setLineDash([]);
 // rainbow only when it can show
 if(state.sunLow&&!state.dogFlip){
  var cols=['#ff4d4d','#ff9a3c','#ffe14d','#4dd96a','#4da6ff','#5a5ae0','#b04de0'];
  g.lineWidth=5;
  for(i=0;i<7;i++){
   g.strokeStyle=cols[i];
   g.globalAlpha=0.8;
   g.beginPath();
   g.arc(W-170,H-40,120-i*5,Math.PI*1.1,Math.PI*1.9);
   g.stroke();
  }
  g.globalAlpha=1;
 }
 // little labels
 g.fillStyle='#cfd6ff';g.font='11px sans-serif';g.textAlign='center';
 g.fillText('sun',sx,H-8);
 g.fillText('you (Heera)',dx,H-6);
 g.fillText('rain',cx,H-8);
 requestAnimationFrame(draw);
}
requestAnimationFrame(draw);
})();
