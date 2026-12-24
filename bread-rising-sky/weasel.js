(function(){
  // Add-on for bread-rising-sky: an Amazon weasel visits the kitchen.
  // Needs <div id="weaselbox"></div> in index.html. Does not touch script.js.
  var box=document.getElementById('weaselbox');
  if(!box)return;
  var mcru=document.getElementById('mcru');
  var mris=document.getElementById('mris');
  var cv=document.createElement('canvas');
  cv.width=360;cv.height=110;cv.style.width='100%';cv.style.height='auto';
  cv.style.background='#05081a';cv.style.border='1px solid #2a3158';cv.style.borderRadius='8px';
  var btn=document.createElement('button');btn.textContent='Let the weasel in';
  var msg=document.createElement('p');msg.className='stage';
  msg.textContent='The Amazon weasel is said to be a small, slim, quick hunter from South America (check).';
  box.appendChild(cv);box.appendChild(btn);box.appendChild(msg);
  var ctx=cv.getContext('2d');
  var here=false,wx=-40,phase=0,peek=0,dogX=300,dogDir=-1,hops=0;
  function pct(el){return el?(parseFloat(el.style.width)||0)/100:0;}
  btn.addEventListener('click',function(){
    here=!here;
    btn.textContent=here?'Send the weasel away':'Let the weasel in';
    if(here){wx=-40;hops=0;msg.textContent='A slender weasel flows in along the floor, low and fast (check).';}
    else msg.textContent='The weasel slips back out into the dark (check).';
  });
  function drawWeasel(x,y,d,arch){
    ctx.save();ctx.translate(x,y);ctx.scale(d,1);
    // long tail
    ctx.strokeStyle='#5a3a24';ctx.lineWidth=4;ctx.lineCap='round';
    ctx.beginPath();ctx.moveTo(-26,-6);ctx.quadraticCurveTo(-38,-10-arch,-44,-4);ctx.stroke();
    // long slim body, arched while bounding (check)
    ctx.strokeStyle='#7a4e2e';ctx.lineWidth=9;
    ctx.beginPath();ctx.moveTo(-24,-5);ctx.quadraticCurveTo(-4,-9-arch*2,16,-5);ctx.stroke();
    // paler belly stripe
    ctx.strokeStyle='#e8dcc0';ctx.lineWidth=3;
    ctx.beginPath();ctx.moveTo(-18,-2);ctx.quadraticCurveTo(-2,-5-arch*2,14,-2);ctx.stroke();
    // head
    ctx.fillStyle='#7a4e2e';
    ctx.beginPath();ctx.ellipse(22,-6,7,5,0,0,6.3);ctx.fill();
    ctx.fillStyle='#e8dcc0';
    ctx.beginPath();ctx.ellipse(26,-3,3,2,0,0,6.3);ctx.fill();
    ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(23,-8,1.3,0,6.3);ctx.fill();
    // little legs
    ctx.fillStyle='#5a3a24';
    ctx.fillRect(-14,-2,3,5);ctx.fillRect(10,-2,3,5);
    ctx.restore();
  }
  function frame(){
    var t=Date.now();
    var cru=pct(mcru),ris=pct(mris);
    ctx.fillStyle='#05081a';ctx.fillRect(0,0,360,110);
    ctx.fillStyle='#3a2c24';ctx.fillRect(0,88,360,22);
    var lw=18+ris*14;
    ctx.fillStyle=cru>0.3?'#b8762f':'#f3e2bd';
    ctx.beginPath();ctx.ellipse(180,88,lw,10+ris*6,0,Math.PI,0);ctx.fill();
    if(here){
      var tx=180-lw-40;
      var near=Math.abs(wx-tx)<8;
      if(!near){
        wx+=1.6;
        if(wx>tx)wx=tx;
        phase+=0.35;
      }else{
        peek+=0.08;
        if(Math.floor(peek)>hops){
          hops=Math.floor(peek);
          if(hops===3)msg.textContent='It rears up on its back legs to look and sniff. Weasels are often said to do this (check).';
        }
      }
      var arch=near?0:Math.abs(Math.sin(phase))*4;
      var rear=near?Math.max(0,Math.sin(peek))*10:0;
      drawWeasel(wx,96-rear*0.4,1,arch);
      if(near){
        ctx.fillStyle='#ffe9a8';ctx.font='11px sans-serif';ctx.textAlign='center';
        ctx.fillText('sniff?',wx+10,70-rear);
      }
      var want=wx+120;
      dogX+=(want-dogX)*0.02;
    }else{
      dogX+=dogDir*0.6;
      if(dogX>340)dogDir=-1;
      if(dogX<200)dogDir=1;
    }
    var dy=82+Math.sin(t/200)*1.5;
    ctx.fillStyle='#ffd24a';ctx.beginPath();ctx.arc(dogX,dy,8,0,6.3);ctx.fill();
    ctx.fillStyle='#000';ctx.beginPath();ctx.arc(dogX-3,dy-1,1.5,0,6.3);ctx.fill();
    ctx.fillStyle='#b9b6d0';ctx.font='11px sans-serif';ctx.textAlign='center';
    ctx.fillText('Heera',dogX,dy-14);
    requestAnimationFrame(frame);
  }
  frame();
})();
