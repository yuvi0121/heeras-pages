(function(){
  // Add-on for bread-rising-sky: an American hog-nosed skunk visits the kitchen.
  // Needs <div id="skunkbox"></div> in index.html (see NOTES.md). Does not touch script.js.
  var box=document.getElementById('skunkbox');
  if(!box)return;
  var mcru=document.getElementById('mcru');
  var mris=document.getElementById('mris');
  var cv=document.createElement('canvas');
  cv.width=360;cv.height=110;cv.style.width='100%';cv.style.height='auto';
  cv.style.background='#05081a';cv.style.border='1px solid #2a3158';cv.style.borderRadius='8px';
  var btn=document.createElement('button');btn.textContent='Let the skunk in';
  var msg=document.createElement('p');msg.className='stage';
  msg.textContent='A hog-nosed skunk is said to root in the ground with its long bare snout (check).';
  box.appendChild(cv);box.appendChild(btn);box.appendChild(msg);
  var ctx=cv.getContext('2d');
  var here=false,sx=-40,sdir=1,dogX=300,dogDir=-1,scared=0,sniffs=0,t0=Date.now();
  function pct(el){return el?(parseFloat(el.style.width)||0)/100:0;}
  btn.addEventListener('click',function(){
    here=!here;
    btn.textContent=here?'Send the skunk away':'Let the skunk in';
    if(here){sx=-40;sdir=1;sniffs=0;msg.textContent='The skunk trundles in, nose down, snuffling at the floor (check).';}
    else msg.textContent='The skunk wanders back out into the night (check).';
  });
  function drawSkunk(x,y,d){
    ctx.save();ctx.translate(x,y);ctx.scale(d,1);
    // tail
    ctx.fillStyle='#f4efe0';
    ctx.beginPath();ctx.ellipse(-22,-14,10,18,-0.5,0,6.3);ctx.fill();
    // body, hog-nosed skunks are often pictured with an all-white back (check)
    ctx.fillStyle='#1c1c24';
    ctx.beginPath();ctx.ellipse(0,-8,22,11,0,0,6.3);ctx.fill();
    ctx.fillStyle='#f4efe0';
    ctx.beginPath();ctx.ellipse(-2,-14,18,5,0,0,6.3);ctx.fill();
    // head and long bare snout
    ctx.fillStyle='#1c1c24';
    ctx.beginPath();ctx.ellipse(22,-5,8,6,0,0,6.3);ctx.fill();
    ctx.fillStyle='#d9a9a0';
    ctx.beginPath();ctx.ellipse(31,-2,6,3,0.3,0,6.3);ctx.fill();
    ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(24,-7,1.4,0,6.3);ctx.fill();
    // legs
    ctx.fillStyle='#1c1c24';
    ctx.fillRect(-12,-1,4,8);ctx.fillRect(10,-1,4,8);
    ctx.restore();
  }
  function frame(){
    var t=Date.now();
    var cru=pct(mcru),ris=pct(mris);
    ctx.fillStyle='#05081a';ctx.fillRect(0,0,360,110);
    ctx.fillStyle='#3a2c24';ctx.fillRect(0,88,360,22);
    // loaf on the floor, size grows with rise
    var lw=18+ris*14;
    ctx.fillStyle=cru>0.3?'#b8762f':'#f3e2bd';
    ctx.beginPath();ctx.ellipse(180,88,lw,10+ris*6,0,Math.PI,0);ctx.fill();
    if(here){
      var tx=180-lw-34;
      sx+=(tx-sx)*0.01+0.12;
      if(sx>tx)sx=tx;
      var nearLoaf=Math.abs(sx-tx)<6;
      var by=96+Math.sin(t/160)*1;
      drawSkunk(sx,by,1);
      if(nearLoaf){
        sniffs++;
        ctx.fillStyle='#ffe9a8';ctx.font='11px sans-serif';ctx.textAlign='center';
        ctx.fillText('snuffle snuffle',sx+16,by-34);
        if(sniffs===120)msg.textContent='It likes the smell of bread. Hog-nosed skunks are said to eat insects and grubs, and sometimes other foods (check).';
      }
      // dog keeps a polite distance
      var want=sx+dogDir*0+110;
      dogX+=(want-dogX)*0.02;
      scared=Math.max(0,scared-0.01);
    }else{
      dogX+=dogDir*0.7;
      if(dogX>340)dogDir=-1;
      if(dogX<200)dogDir=1;
    }
    var dy=88+Math.sin(t/200)*1.5;
    ctx.fillStyle='#ffd24a';ctx.beginPath();ctx.arc(dogX,dy,8,0,6.3);ctx.fill();
    ctx.fillStyle='#000';ctx.beginPath();ctx.arc(dogX-3,dy-1,1.5,0,6.3);ctx.fill();
    ctx.fillStyle='#b9b6d0';ctx.font='11px sans-serif';ctx.textAlign='center';
    ctx.fillText(here?'Heera (keeps her distance)':'Heera',dogX,dy-14);
    requestAnimationFrame(frame);
  }
  frame();
})();
