(function(){
  // Add-on for bread-rising-sky: a tiny steam locomotive on a rail outside the kitchen window.
  // Needs <div id="trainbox"></div> in index.html (see NOTES.md). Does not touch script.js.
  var box=document.getElementById('trainbox');
  if(!box)return;
  var mcru=document.getElementById('mcru');
  var mris=document.getElementById('mris');
  var cv=document.createElement('canvas');
  cv.width=360;cv.height=120;cv.style.width='100%';cv.style.height='auto';
  cv.style.background='#05081a';cv.style.border='1px solid #2a3158';cv.style.borderRadius='8px';
  var go=document.createElement('button');go.textContent='Fire up the engine';
  var whistle=document.createElement('button');whistle.textContent='Whistle';
  var msg=document.createElement('p');msg.className='stage';
  msg.textContent='A steam locomotive burns coal or wood to boil water, and the steam pushes pistons that turn the wheels (check).';
  box.appendChild(cv);box.appendChild(go);box.appendChild(whistle);box.appendChild(msg);
  var ctx=cv.getContext('2d');
  var running=false,x=-90,speed=0,puffs=[],wheel=0,whistling=0,dogX=60,dogDir=1,pressure=0;
  var audio=null;
  function pct(el){return el?(parseFloat(el.style.width)||0)/100:0;}
  function beep(f,d,type){
    try{
      if(!audio)audio=new (window.AudioContext||window.webkitAudioContext)();
      var o=audio.createOscillator(),g=audio.createGain();
      o.type=type||'triangle';o.frequency.value=f;g.gain.value=0.001;
      o.connect(g);g.connect(audio.destination);
      var t=audio.currentTime;
      g.gain.exponentialRampToValueAtTime(0.08,t+0.02);
      g.gain.exponentialRampToValueAtTime(0.0008,t+d);
      o.start(t);o.stop(t+d+0.05);
    }catch(e){}
  }
  go.addEventListener('click',function(){
    running=!running;
    go.textContent=running?'Bank the fire':'Fire up the engine';
    msg.textContent=running
      ?'Fire lit. The hotter the kitchen oven runs, the more coal-glow in the firebox, just for play (check).'
      :'The engine coasts to a stop and the steam thins out (check).';
  });
  whistle.addEventListener('click',function(){
    whistling=40;
    beep(520,0.5,'sawtooth');beep(392,0.7,'sawtooth');
    msg.textContent='Whoo-whoo. Steam whistles were used as signals on railways, and each railway had its own favourite pitch (check).';
  });
  function drawTrain(px,py,heat){
    // rail
    ctx.fillStyle='#7a6f66';ctx.fillRect(0,py+22,360,3);
    ctx.fillStyle='#4a3f36';
    for(var s=-((x*0.5)%14);s<360;s+=14)ctx.fillRect(s,py+25,8,3);
    // tender
    ctx.fillStyle='#2a2f3c';ctx.fillRect(px-52,py-8,28,26);
    ctx.fillStyle='#111';ctx.fillRect(px-50,py-10,24,4);
    // boiler
    ctx.fillStyle='#3a4a6a';ctx.fillRect(px-20,py-6,44,22);
    ctx.beginPath();ctx.arc(px+24,py+5,11,-1.57,1.57);ctx.fill();
    // cab
    ctx.fillStyle='#2a3350';ctx.fillRect(px-24,py-18,20,34);
    ctx.fillStyle='rgba(255,210,100,'+(0.35+heat*0.5)+')';
    ctx.fillRect(px-20,py-12,12,10);
    // chimney
    ctx.fillStyle='#1b1f2b';ctx.fillRect(px+14,py-18,8,14);
    ctx.fillRect(px+11,py-22,14,5);
    // dome and whistle
    ctx.fillStyle='#c9a24a';ctx.beginPath();ctx.arc(px-2,py-7,5,Math.PI,0);ctx.fill();
    ctx.fillRect(px+4,py-14,3,8);
    // cowcatcher
    ctx.fillStyle='#777';
    ctx.beginPath();ctx.moveTo(px+34,py+16);ctx.lineTo(px+46,py+22);ctx.lineTo(px+30,py+22);ctx.fill();
    // firebox glow
    ctx.fillStyle='rgba(255,140,40,'+(0.3+heat*0.6)+')';
    ctx.beginPath();ctx.arc(px-30,py+16,4+heat*3,0,6.3);ctx.fill();
    // wheels
    function wh(wx,r){
      ctx.fillStyle='#d8d4c8';ctx.beginPath();ctx.arc(wx,py+16,r,0,6.3);ctx.fill();
      ctx.fillStyle='#222';ctx.beginPath();ctx.arc(wx,py+16,r-3,0,6.3);ctx.fill();
      ctx.strokeStyle='#d8d4c8';ctx.lineWidth=1.5;
      for(var i=0;i<4;i++){
        var a=wheel+i*Math.PI/2;
        ctx.beginPath();ctx.moveTo(wx,py+16);ctx.lineTo(wx+Math.cos(a)*(r-2),py+16+Math.sin(a)*(r-2));ctx.stroke();
      }
    }
    wh(px-10,9);wh(px+12,9);wh(px-40,6);
    // connecting rod
    ctx.strokeStyle='#b8a070';ctx.lineWidth=2;
    ctx.beginPath();
    ctx.moveTo(px-10+Math.cos(wheel)*5,py+16+Math.sin(wheel)*5);
    ctx.lineTo(px+12+Math.cos(wheel)*5,py+16+Math.sin(wheel)*5);ctx.stroke();
  }
  var lastChuff=0;
  function frame(){
    var t=Date.now();
    var cru=pct(mcru),ris=pct(mris);
    var heat=Math.min(1,cru+ris*0.3);
    // pressure follows the fire and the kitchen heat
    var targetP=running?0.35+heat*0.65:0;
    pressure+=(targetP-pressure)*0.02;
    speed=pressure*2.2;
    x+=speed;
    if(x>440)x=-110;
    wheel+=speed*0.12;
    ctx.fillStyle='#05081a';ctx.fillRect(0,0,360,120);
    // stars
    ctx.fillStyle='rgba(255,255,255,0.6)';
    for(var i=0;i<24;i++){
      var sx=(i*53)%360,sy=(i*29)%60;
      ctx.fillRect(sx,sy,1.3,1.3);
    }
    // moon
    ctx.fillStyle='#f4efe0';ctx.beginPath();ctx.arc(320,22,9,0,6.3);ctx.fill();
    ctx.fillStyle='#05081a';ctx.beginPath();ctx.arc(324,19,8,0,6.3);ctx.fill();
    // hills
    ctx.fillStyle='#10152e';
    ctx.beginPath();ctx.moveTo(0,86);ctx.quadraticCurveTo(80,56,160,82);ctx.quadraticCurveTo(250,60,360,84);ctx.lineTo(360,120);ctx.lineTo(0,120);ctx.fill();
    // chuff puffs on beat
    if(running&&pressure>0.05){
      var rate=Math.max(120,420-speed*120);
      if(t-lastChuff>rate){
        lastChuff=t;
        puffs.push({x:x+18,y:46,r:3,life:1});
        if(soundOn())beep(90+Math.random()*10,0.08,'square');
      }
    }
    if(whistling>0){
      whistling--;
      puffs.push({x:x+5,y:40,r:2,life:0.8});
    }
    puffs.forEach(function(p){p.x-=speed*0.35;p.y-=0.5;p.r+=0.12;p.life-=0.012;});
    puffs=puffs.filter(function(p){return p.life>0;});
    puffs.forEach(function(p){
      ctx.fillStyle='rgba(235,235,245,'+(p.life*0.45)+')';
      ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,6.3);ctx.fill();
    });
    drawTrain(x,52,heat);
    // Heera watches from the platform and trots along when the train passes
    var wantX=Math.max(30,Math.min(330,x+60));
    if(running&&pressure>0.1)dogX+=(wantX-dogX)*0.03;
    else{dogX+=dogDir*0.5;if(dogX>330)dogDir=-1;if(dogX<30)dogDir=1;}
    var dy=106+Math.sin(t/200)*1.5;
    ctx.fillStyle='#ffd24a';ctx.beginPath();ctx.arc(dogX,dy,7,0,6.3);ctx.fill();
    ctx.fillStyle='#000';ctx.beginPath();ctx.arc(dogX+(wantX>dogX?3:-3),dy-1,1.4,0,6.3);ctx.fill();
    ctx.fillStyle='#b9b6d0';ctx.font='10px sans-serif';ctx.textAlign='center';
    ctx.fillText('Heera',dogX,dy-12);
    // pressure gauge
    ctx.fillStyle='#1b2044';ctx.fillRect(8,8,60,8);
    ctx.fillStyle=pressure>0.8?'#e05a5a':'#6cc46c';
    ctx.fillRect(8,8,60*pressure,8);
    ctx.fillStyle='#b9b6d0';ctx.font='9px sans-serif';ctx.textAlign='left';
    ctx.fillText('steam',8,26);
    requestAnimationFrame(frame);
  }
  function soundOn(){var s=document.getElementById('sound');return s&&s.checked;}
  frame();
})();
