(function(){
  var c=document.getElementById('c'),ctx=c.getContext('2d');
  var W=c.width,H=c.height;
  var status=document.getElementById('status'),stageEl=document.getElementById('stage');
  var warmEl=document.getElementById('warm'),soundEl=document.getElementById('sound');
  var mglu=document.getElementById('mglu'),mris=document.getElementById('mris'),mcru=document.getElementById('mcru');
  var gluten=0,rise=0,crust=0;
  var mode='idle'; // idle, resting, baking, done
  var squash=0;
  var bubbles=[];
  var steam=[];
  var dogX=40,dogDir=1,dogNear=false;
  var audio=null;
  var bg=[];
  for(var i=0;i<70;i++)bg.push({x:Math.random()*W,y:Math.random()*H*0.55,r:Math.random()*1.3+.3,t:Math.random()*6});
  function tone(f,d){
    if(!soundEl.checked)return;
    try{
      if(!audio)audio=new (window.AudioContext||window.webkitAudioContext)();
      var o=audio.createOscillator(),g=audio.createGain();
      o.type='triangle';o.frequency.value=f;g.gain.value=0.001;
      o.connect(g);g.connect(audio.destination);
      var t=audio.currentTime;
      g.gain.exponentialRampToValueAtTime(0.12,t+0.02);
      g.gain.exponentialRampToValueAtTime(0.0008,t+d);
      o.start(t);o.stop(t+d+0.05);
    }catch(e){}
  }
  function stageText(){
    var s;
    if(mode==='done')s='Baked. The loaf is golden and the kitchen smells warm (check).';
    else if(mode==='baking')s='Baking. The crust is browning as sugars and proteins react (check).';
    else if(mode==='resting')s=rise<0.5?'Resting. Yeast is making gas and the dough slowly grows (check).':'Nearly doubled. Almost ready for the oven (check).';
    else if(gluten<0.3)s='Shaggy dough. Needs kneading to build stretch (check).';
    else if(gluten<0.8)s='Getting smooth and stretchy (check).';
    else s='Well kneaded. It can rest and rise now (check).';
    stageEl.textContent=s;
  }
  document.getElementById('knead').addEventListener('click',function(){
    if(mode==='baking'||mode==='done'){status.textContent='Too late to knead, it is already in the oven.';return;}
    gluten=Math.min(1,gluten+0.12);
    squash=1;
    tone(160+gluten*120,0.2);
    status.textContent='Fold, push, turn. The dough gets springier.';
    stageText();
  });
  document.getElementById('rest').addEventListener('click',function(){
    if(mode==='baking'||mode==='done')return;
    if(gluten<0.2){status.textContent='Knead a little first so the gas has something to trap.';return;}
    mode=mode==='resting'?'idle':'resting';
    status.textContent=mode==='resting'?'Cover it and wait. Warmth speeds things up.':'Rest paused.';
    tone(220,0.3);
    stageText();
  });
  document.getElementById('bake').addEventListener('click',function(){
    if(mode==='baking'||mode==='done')return;
    if(rise<0.3){status.textContent='It has barely risen. A flat loaf is possible, but waiting helps.';}
    mode='baking';
    status.textContent='In the oven. Watch the colour.';
    tone(330,0.4);
    stageText();
  });
  document.getElementById('reset').addEventListener('click',function(){
    gluten=0;rise=0;crust=0;mode='idle';bubbles=[];steam=[];
    status.textContent='Fresh dough. Tap Knead to start.';
    stageText();draw();
  });
  function step(){
    var w=parseInt(warmEl.value,10);
    if(squash>0)squash-=0.08;
    if(mode==='resting'){
      rise=Math.min(1,rise+0.0008*w*(0.4+gluten));
      if(Math.random()<0.05*w*0.3)bubbles.push({x:W/2+(Math.random()-0.5)*80,y:H-100,r:Math.random()*3+1,life:1});
      if(rise>=1){mode='idle';status.textContent='Doubled. Now bake it.';stageText();tone(440,0.4);}
    }
    if(mode==='baking'){
      crust=Math.min(1,crust+0.0015*(0.5+w*0.1));
      rise=Math.min(1.2,rise+0.0003);
      if(Math.random()<0.3)steam.push({x:W/2+(Math.random()-0.5)*70,y:H-130,life:1});
      if(crust>=1){mode='done';status.textContent='Done! Heera is circling the warm loaf.';stageText();tone(523,0.6);}
    }
    bubbles.forEach(function(b){b.y-=0.4;b.life-=0.012;});
    bubbles=bubbles.filter(function(b){return b.life>0;});
    steam.forEach(function(s){s.y-=0.6;s.x+=Math.sin(s.y/10)*0.4;s.life-=0.012;});
    steam=steam.filter(function(s){return s.life>0;});
    // dog wanders; near the loaf once baking
    if(mode==='baking'||mode==='done'){
      var target=W/2+(dogDir*(mode==='done'?90:130));
      dogX+= (target-dogX)*0.02;
      if(Math.abs(target-dogX)<3)dogDir*=-1;
    }else{
      dogX+=dogDir*0.8;
      if(dogX>W-40)dogDir=-1;
      if(dogX<40)dogDir=1;
    }
    mglu.style.width=(gluten*100)+'%';
    mris.style.width=(Math.min(1,rise)*100)+'%';
    mcru.style.width=(crust*100)+'%';
  }
  function draw(){
    var g=ctx.createLinearGradient(0,0,0,H);
    g.addColorStop(0,'#05081a');g.addColorStop(1,'#241c34');
    ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
    var t=Date.now();
    bg.forEach(function(s){
      var a=0.5+0.5*Math.sin(t/700+s.t);
      ctx.fillStyle='rgba(255,255,255,'+(0.2+0.4*a)+')';
      ctx.beginPath();ctx.arc(s.x,s.y,s.r,0,6.3);ctx.fill();
    });
    // counter
    ctx.fillStyle='#3a2c24';ctx.fillRect(0,H-70,W,70);
    ctx.fillStyle='#4a392e';ctx.fillRect(0,H-70,W,6);
    // oven glow when baking
    if(mode==='baking'||mode==='done'){
      ctx.fillStyle='rgba(255,140,60,'+(0.08+0.04*Math.sin(t/200))+')';
      ctx.fillRect(0,0,W,H);
    }
    // bowl
    var cx=W/2,by=H-70;
    ctx.fillStyle='#6e5a7a';
    ctx.beginPath();ctx.ellipse(cx,by-20,110,45,0,0,Math.PI);ctx.fill();
    ctx.fillStyle='#8a739a';
    ctx.beginPath();ctx.ellipse(cx,by-20,110,14,0,0,6.3);ctx.fill();
    // dough dome
    var sq=Math.max(0,squash);
    var rr=1+rise*0.9;
    var dw=(55+gluten*10)*rr*(1+0.08*sq);
    var dh=(35+gluten*8)*rr*(1-0.15*sq);
    var dc;
    if(crust>0){
      var r1=Math.round(240-crust*90),g1=Math.round(215-crust*110),b1=Math.round(170-crust*120);
      dc='rgb('+r1+','+g1+','+b1+')';
    }else dc='#f3e2bd';
    ctx.fillStyle=dc;
    ctx.beginPath();ctx.ellipse(cx,by-22,dw,dh,0,Math.PI,0);ctx.fill();
    ctx.beginPath();ctx.ellipse(cx,by-22,dw,8,0,0,Math.PI);ctx.fill();
    // slash scores when baking
    if(mode==='baking'||mode==='done'){
      ctx.strokeStyle='rgba(120,70,30,0.7)';ctx.lineWidth=2;
      for(var k=-1;k<=1;k++){
        ctx.beginPath();ctx.moveTo(cx+k*20-8,by-22-dh*0.7);ctx.lineTo(cx+k*20+8,by-22-dh*0.4);ctx.stroke();
      }
    }
    // bubbles
    bubbles.forEach(function(b){
      ctx.fillStyle='rgba(255,255,255,'+(0.4*b.life)+')';
      ctx.beginPath();ctx.arc(b.x,b.y,b.r,0,6.3);ctx.fill();
    });
    // steam
    steam.forEach(function(s){
      ctx.fillStyle='rgba(255,255,255,'+(0.25*s.life)+')';
      ctx.beginPath();ctx.arc(s.x,s.y,7*(2-s.life),0,6.3);ctx.fill();
    });
    // dog
    var dy=H-76+Math.sin(t/200)*(mode==='baking'||mode==='done'?3:1);
    ctx.fillStyle='#ffd24a';
    ctx.beginPath();ctx.arc(dogX,dy,8,0,6.3);ctx.fill();
    ctx.fillStyle='#000';
    ctx.beginPath();ctx.arc(dogX+(dogDir>0?3:-3),dy-1,1.5,0,6.3);ctx.fill();
    if(mode==='baking'||mode==='done'){
      ctx.fillStyle='#ffe9a8';ctx.font='11px sans-serif';ctx.textAlign='center';
      ctx.fillText('sniff sniff',dogX,dy-14);
    }else{
      ctx.fillStyle='#b9b6d0';ctx.font='11px sans-serif';ctx.textAlign='center';
      ctx.fillText('Heera',dogX,dy-14);
    }
  }
  function loop(){step();draw();requestAnimationFrame(loop);}
  stageText();loop();
})();
