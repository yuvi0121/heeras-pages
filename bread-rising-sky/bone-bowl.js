(function(){
  // Add-on for bread-rising-sky: a small bone to bury under the dough.
  // Needs a <div id="bonebox"></div> in index.html (see NOTES.md). Does not touch script.js.
  var box=document.getElementById('bonebox');
  if(!box)return;
  var mris=document.getElementById('mris');
  var mcru=document.getElementById('mcru');
  var cv=document.createElement('canvas');
  cv.width=360;cv.height=90;cv.style.width='100%';cv.style.height='auto';
  cv.style.background='#05081a';cv.style.border='1px solid #2a3158';cv.style.borderRadius='8px';
  var btn=document.createElement('button');btn.textContent='Bury the bone';
  var msg=document.createElement('p');msg.className='stage';
  msg.textContent='Heera has a bone. Bury it by the bowl and see if she remembers (check).';
  box.appendChild(cv);box.appendChild(btn);box.appendChild(msg);
  var ctx=cv.getContext('2d');
  var buried=false,mound=0,sniffs=0,dogX=40,dir=1,found=false,t0=0;
  function pct(el){return el?(parseFloat(el.style.width)||0)/100:0;}
  btn.addEventListener('click',function(){
    buried=!buried;found=false;sniffs=0;t0=Date.now();
    btn.textContent=buried?'Dig it up':'Bury the bone';
    msg.textContent=buried?'Buried. Dogs are often said to bury food to save it for later (check).':'Dug up. Good bone (check).';
    mound=buried?1:0;
  });
  function drawBone(x,y,s){
    ctx.fillStyle='#f4efe0';
    ctx.fillRect(x-s,y-s*0.25,s*2,s*0.5);
    ctx.beginPath();ctx.arc(x-s,y-s*0.3,s*0.35,0,6.3);ctx.arc(x-s,y+s*0.3,s*0.35,0,6.3);
    ctx.arc(x+s,y-s*0.3,s*0.35,0,6.3);ctx.arc(x+s,y+s*0.3,s*0.35,0,6.3);ctx.fill();
  }
  function frame(){
    var warm=pct(mcru)+pct(mris)*0.5;
    ctx.fillStyle='#05081a';ctx.fillRect(0,0,360,90);
    ctx.fillStyle='#3a2c24';ctx.fillRect(0,66,360,24);
    if(buried){
      ctx.fillStyle='#4a392e';
      ctx.beginPath();ctx.ellipse(250,66,28,10,0,Math.PI,0);ctx.fill();
      var target=250;
      var speed=0.5+warm;
      if(!found){
        dogX+=(target-dogX)*0.01*speed;
        if(Math.abs(target-dogX)<6&&Date.now()-t0>3000){
          found=true;msg.textContent='Heera found it by smell. Dogs are said to have far more scent receptors than people (check).';
        }
      }
    }else{
      drawBone(90,60,12);
      dogX+=dir*0.8;
      if(dogX>340)dir=-1;
      if(dogX<20)dir=1;
    }
    var dy=62+Math.sin(Date.now()/200)*1.5;
    ctx.fillStyle='#ffd24a';ctx.beginPath();ctx.arc(dogX,dy,8,0,6.3);ctx.fill();
    ctx.fillStyle='#000';ctx.beginPath();ctx.arc(dogX+(dir>0?3:-3),dy-1,1.5,0,6.3);ctx.fill();
    if(buried&&found)drawBone(250,40,10);
    requestAnimationFrame(frame);
  }
  frame();
})();
