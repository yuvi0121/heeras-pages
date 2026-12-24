(function(){
  // Add-on for bread-rising-sky: an African palm civet visits the kitchen.
  // Needs <div id="civetbox"></div> in index.html (see NOTES.md). Does not touch script.js.
  var box=document.getElementById('civetbox');
  if(!box)return;
  var mcru=document.getElementById('mcru');
  var mris=document.getElementById('mris');
  var cv=document.createElement('canvas');
  cv.width=360;cv.height=120;cv.style.width='100%';cv.style.height='auto';
  cv.style.background='#05081a';cv.style.border='1px solid #2a3158';cv.style.borderRadius='8px';
  var btn=document.createElement('button');btn.textContent='Let the civet in';
  var climb=document.createElement('button');climb.textContent='Up the shelf';
  var msg=document.createElement('p');msg.className='stage';
  msg.textContent='An African palm civet is said to be a night-active, tree-climbing animal with a long body and a ringed tail (check).';
  box.appendChild(cv);box.appendChild(btn);box.appendChild(climb);box.appendChild(msg);
  var ctx=cv.getContext('2d');
  var here=false,up=false,cx=-50,cy=0,dogX=300,dogDir=-1,nibble=0,t0=Date.now();
  function pct(el){return el?(parseFloat(el.style.width)||0)/100:0;}
  btn.addEventListener('click',function(){
    here=!here;up=false;
    btn.textContent=here?'Send the civet away':'Let the civet in';
    if(here){cx=-50;nibble=0;msg.textContent='The civet pads in on short legs, low and quiet. Palm civets are often described as mostly eating fruit, with some small animals too (check).';}
    else msg.textContent='The civet slips back out into the dark (check).';
  });
  climb.addEventListener('click',function(){
    if(!here){msg.textContent='Let the civet in first.';return;}
    up=!up;
    msg.textContent=up?'It climbs the shelf with ease. Palm civets are said to spend a lot of time up in trees (check).':'It comes back down to the floor (check).';
  });
  function drawCivet(x,y,d,wob){
    ctx.save();ctx.translate(x,y);ctx.scale(d,1);
    // long ringed tail
    for(var i=0;i<6;i++){
      ctx.fillStyle=i%2?'#d8c9a8':'#3a2f26';
      ctx.beginPath();ctx.ellipse(-26-i*7,-12+Math.sin(wob+i)*2-i*1.2,5,4,0,0,6.3);ctx.fill();
    }
    // body, brownish with dark spots (check)
    ctx.fillStyle='#6b5a44';
    ctx.beginPath();ctx.ellipse(0,-10,24,10,0,0,6.3);ctx.fill();
    ctx.fillStyle='#2e241b';
    [[-12,-12],[-3,-15],[6,-11],[-6,-6],[12,-15]].forEach(function(p){
      ctx.beginPath();ctx.arc(p[0],p[1],2,0,6.3);ctx.fill();
    });
    // head with dark mask and pale nose
    ctx.fillStyle='#4a3c2d';
    ctx.beginPath();ctx.ellipse(26,-9,9,7,0,0,6.3);ctx.fill();
    ctx.fillStyle='#d8c9a8';
    ctx.beginPath();ctx.ellipse(33,-7,4,3,0,0,6.3);ctx.fill();
    ctx.fillStyle='#2e241b';
    ctx.beginPath();ctx.arc(34,-7,1.3,0,6.3);ctx.fill();
    ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(28,-11,1.5,0,6.3);ctx.fill();
    ctx.fillStyle='#4a3c2d';
    ctx.beginPath();ctx.arc(22,-15,3,0,6.3);ctx.fill();
    // short legs
    ctx.fillStyle='#2e241b';
    ctx.fillRect(-14,-3,4,7);ctx.fillRect(12,-3,4,7);
    ctx.restore();
  }
  function frame(){
    var t=Date.now();
    var cru=pct(mcru),ris=pct(mris);
    ctx.fillStyle='#05081a';ctx.fillRect(0,0,360,120);
    // shelf
    ctx.fillStyle='#4a392e';ctx.fillRect(210,48,130,6);
    ctx.fillStyle='#3a2c24';ctx.fillRect(0,100,360,20);
    // loaf on shelf
    var lw=14+ris*12;
    ctx.fillStyle=cru>0.3?'#b8762f':'#f3e2bd';
    ctx.beginPath();ctx.ellipse(300,48,lw,8+ris*5,0,Math.PI,0);ctx.fill();
    if(here){
      var wob=t/150;
      var tx=up?270:150;
      cx+=(tx-cx)*0.015+0.1;
      var ty=up?46:100;
      cy+=(ty-cy)*0.06;
      drawCivet(cx,cy||100,1,wob);
      if(up&&Math.abs(cx-tx)<30){
        nibble+=1;
        if(nibble%40<20){
          ctx.fillStyle='#ffe9a8';ctx.font='11px sans-serif';ctx.textAlign='center';
          ctx.fillText('sniff...',cx+20,cy-30);
        }
      }
      // Heera keeps a polite distance
      var targetD=cx+(up?120:90);
      dogX+=(Math.max(60,Math.min(340,targetD))-dogX)*0.02;
      dogDir=dogX>cx?-1:1;
    }else{
      dogX+=dogDir*0.7;
      if(dogX>330)dogDir=-1;
      if(dogX<30)dogDir=1;
    }
    var dy=96+Math.sin(t/200)*1.5;
    ctx.fillStyle='#ffd24a';ctx.beginPath();ctx.arc(dogX,dy,8,0,6.3);ctx.fill();
    ctx.fillStyle='#000';ctx.beginPath();ctx.arc(dogX+(dogDir>0?3:-3),dy-1,1.5,0,6.3);ctx.fill();
    ctx.fillStyle='#b9b6d0';ctx.font='11px sans-serif';ctx.textAlign='center';
    ctx.fillText('Heera',dogX,dy-14);
    requestAnimationFrame(frame);
  }
  frame();
})();
