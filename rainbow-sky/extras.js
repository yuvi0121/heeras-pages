(function(){
// extras.js: moonbow mode + dog-vision toggle for rainbow-sky.
// Self-contained: builds its own buttons and its own overlay canvas on top of #sky.
// Wire with one tag before </body>: <script src="extras.js"></script>
var cv=document.getElementById('sky');
if(!cv)return;
var status=document.getElementById('status');
var controls=document.querySelector('.controls');
var moonbow=false, dog=false;
var W=cv.width,H=cv.height;

// overlay canvas, same size and place as the main sky, ignores taps
var wrap=document.createElement('div');
wrap.style.cssText='position:relative;display:block;width:100%;max-width:640px;margin:0 auto;';
cv.parentNode.insertBefore(wrap,cv);
wrap.appendChild(cv);
cv.style.display='block';
var ov=document.createElement('canvas');
ov.width=W;ov.height=H;
ov.style.cssText='position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;border-radius:10px;';
wrap.appendChild(ov);
var o=ov.getContext('2d');

function mkBtn(label,fn){
 var b=document.createElement('button');
 b.textContent=label;
 b.onclick=fn;
 if(controls)controls.appendChild(b);
 return b;
}
var mb=mkBtn('Moonbow: off',function(){
 moonbow=!moonbow;
 mb.textContent='Moonbow: '+(moonbow?'on':'off');
 if(status)status.textContent=moonbow
 ?'Moonbow: a pale ghost rainbow, almost white to the eye. (check)'
 :'Moonbow off.';
});
var db=mkBtn('Dog eyes: off',function(){
 dog=!dog;
 db.textContent='Dog eyes: '+(dog?'on':'off');
 if(status)status.textContent=dog
 ?'Dog eyes: mostly blues and yellows, reds look dull. (check)'
 :'Human eyes again.';
});

// the pale band colours for a moonbow
var pale=['#c9c4c4','#cfc8bd','#d6d2b8','#bccbc0','#b9c6d6','#bcbcd8','#c6bcd8'];
// a dog-vision guess: reds and greens fade toward a yellowish grey, blues stay
var dogCols=['#7a6a3a','#9a8a44','#d9c64a','#b3a85a','#4da6ff','#4a5fd0','#5a63b8'];
var names=['Red','Orange','Yellow','Green','Blue','Indigo','Violet'];

function moon(){
 // read where the moon is from the main sketch: top right, fixed place
 return {x:W-90,y:60};
}

function drawBow(t){
 var m=moon();
 var cx=W*0.45, cy=H+60;
 var base=210;
 for(var i=0;i<7;i++){
  var r=base-i*9;
  o.strokeStyle=pale[i];
  o.globalAlpha=0.28+0.1*Math.sin(t/900+i);
  o.lineWidth=8;
  o.beginPath();
  o.arc(cx,cy,r,Math.PI*1.12,Math.PI*1.88);
  o.stroke();
 }
 o.globalAlpha=1;
 // a soft halo round the moon
 var g=o.createRadialGradient(m.x,m.y,10,m.x,m.y,70);
 g.addColorStop(0,'rgba(255,250,220,0.35)');
 g.addColorStop(1,'rgba(255,250,220,0)');
 o.fillStyle=g;
 o.fillRect(m.x-80,m.y-80,160,160);
}

function drawDogKey(){
 // a little strip showing what a dog might see for each band
 var x0=14,y0=H-30,w=26;
 o.font='10px sans-serif';o.textAlign='center';
 for(var i=0;i<7;i++){
  o.fillStyle=dogCols[i];
  o.fillRect(x0+i*(w+4),y0,w,12);
  o.fillStyle='#e8ecff';
  o.fillText(names[i].charAt(0),x0+i*(w+4)+w/2,y0-3);
 }
 o.fillStyle='#e8ecff';o.textAlign='left';
 o.fillText('dog guess (check)',x0+7*(w+4)+4,y0+10);
}

function loop(t){
 o.clearRect(0,0,W,H);
 if(dog){
  // tint the whole sky a little toward dull yellow-blue
  o.fillStyle='rgba(120,110,40,0.14)';
  o.fillRect(0,0,W,H);
  drawDogKey();
 }
 if(moonbow)drawBow(t);
 requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
})();
