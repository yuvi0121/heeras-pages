(function(){
  // Add-on for bread-rising-sky: a pneumatic air hammer (fabrication) that taps a steel plate under a small loaf.
  // Needs <div id="hammerbox"></div> in index.html. Does not touch script.js.
  // Sitting 12: hammer now reads the crust meter (a darker crust makes a dull, deeper tick),
  // gluten meter makes the loaf squash less (a stretchy loaf springs back), a plate-flatness readout,
  // a Reset plate button, and a keyboard shortcut (H toggles the valve).
  var box=document.getElementById('hammerbox');
  if(!box)return;
  var mris=document.getElementById('mris');
  var mglu=document.getElementById('mglu');
  var mcru=document.getElementById('mcru');
  var cv=document.createElement('canvas');
  cv.width=360;cv.height=130;cv.style.width='100%';cv.style.height='auto';
  cv.style.background='#05081a';cv.style.border='1px solid #2a3158';cv.style.borderRadius='8px';
  var onb=document.createElement('button');onb.textContent='Open the air valve';
  var rst=document.createElement('button');rst.textContent='New steel plate';
  var lab=document.createElement('label');lab.textContent=' Air pressure ';
  var psi=document.createElement('input');psi.type='range';psi.min='1';psi.max='10';psi.value='4';
  lab.appendChild(psi);
  var msg=document.createElement('p');msg.className='stage';
  msg.textContent='An air hammer is a tool driven by compressed air: a small piston strikes a chisel or set very fast, used in metal fabrication to shape, flatten and chip (check). Press H to toggle the valve.';
  var read=document.createElement('p');read.className='stage';
  box.appendChild(cv);box.appendChild(onb);box.appendChild(rst);box.appendChild(lab);box.appendChild(msg);box.appendChild(read);
  var ctx=cv.getContext('2d');
  var on=false,phase=0,hits=0,flat=0,sparks=[],dogX=300,audio=null,lastHit=0,shake=0;
  function pct(el){return el?(parseFloat(el.style.width)||0)/100:0;}
  function tick(f,vol){
    try{
      if(!audio)audio=new (window.AudioContext||window.webkitAudioContext)();
      var o=audio.createOscillator(),g=audio.createGain();
      o.type='square';o.frequency.value=f;g.gain.value=0.001;
      o.connect(g);g.connect(audio.destination);
      var t=audio.currentTime;
      g.gain.exponentialRampToValueAtTime(vol||0.04,t+0.003);
      g.gain.exponentialRampToValueAtTime(0.0008,t+0.05);
      o.start(t);o.stop(t+0.07);
    }catch(e){}
  }
  function toggle(){
    on=!on;
    onb.textContent=on?'Close the air valve':'Open the air valve';
    msg.textContent=on
      ?'Brrrrap. The hammer chatters on a steel plate. Higher air pressure is said to mean faster, harder blows, and operators wear ear protection (check).'
      :'The air hisses out and the hammer rests. Heera relaxes her ears (check).';
  }
  onb.addEventListener('click',toggle);
  rst.addEventListener('click',function(){
    flat=0;hits=0;sparks=[];
    msg.textContent='A fresh, slightly bumpy plate is clamped to the bench (check).';
  });
  document.addEventListener('keydown',function(e){
    var k=(e.key||'').toLowerCase();
    if(k==='h'&&!e.ctrlKey&&!e.metaKey&&!e.altKey){
      var tag=(e.target&&e.target.tagName)||'';
      if(tag==='INPUT'||tag==='TEXTAREA')return;
      toggle();
    }
  });
  function frame(){
    var t=Date.now();
    var p=parseInt(psi.value,10);
    var ris=pct(mris),glu=pct(mglu),cru=pct(mcru);
    ctx.fillStyle='#05081a';ctx.fillRect(0,0,360,130);
    // bench
    ctx.fillStyle='#3a2c24';ctx.fillRect(0,108,360,22);
    ctx.fillStyle='#555a66';ctx.fillRect(70,96,150,12);
    // steel plate that slowly flattens
    var bump=Math.max(0,14-flat);
    ctx.fillStyle='#8a90a0';
    ctx.beginPath();ctx.moveTo(80,96);ctx.quadraticCurveTo(145,96-bump*1.6,210,96);ctx.lineTo(210,92);ctx.lineTo(80,92);ctx.fill();
    // small dough loaf on the plate: stretchy (glu) dough springs back, a crusty loaf is rigid
    var lw=18+ris*14;
    var squash=Math.min(6,flat*0.3)*(1-glu*0.6)*(1-cru*0.5);
    ctx.fillStyle=cru>0.3?'#b8762f':'#e9cf9a';
    ctx.beginPath();ctx.ellipse(145,92-bump,lw,9+ris*6-squash,0,Math.PI,0);ctx.fill();
    // hammer
    var rate=on?p*1.4:0;
    phase+=rate*0.18;
    var stroke=on?Math.abs(Math.sin(phase)):0;
    var hy=22+(1-stroke)*18;
    var hitNow=on&&stroke>0.97&&t-lastHit>60;
    if(hitNow){
      lastHit=t;hits++;flat=Math.min(14,flat+0.05*p);shake=3;
      if(hits%3===0){
        // darker crust -> deeper, duller tick
        tick(180+p*20-cru*80,0.04-cru*0.015);
      }
      for(var i=0;i<2;i++)sparks.push({x:145+Math.random()*10-5,y:90,vx:(Math.random()-0.5)*3,vy:-Math.random()*2.5,l:20});
    }
    shake*=0.8;
    ctx.fillStyle='#c9a24a';ctx.fillRect(138,hy-22+shake,14,24);
    ctx.fillStyle='#2a3350';ctx.fillRect(130,hy-30+shake,30,10);
    ctx.fillStyle='#777';ctx.fillRect(143,hy+2+shake,4,Math.max(2,70-hy));
    // air hose
    ctx.strokeStyle='#4a6a4a';ctx.lineWidth=3;
    ctx.beginPath();ctx.moveTo(160,hy-26);ctx.bezierCurveTo(200,10,240,60,300,50);ctx.stroke();
    // sparks
    for(var j=sparks.length-1;j>=0;j--){
      var s=sparks[j];s.x+=s.vx;s.y+=s.vy;s.vy+=0.15;s.l--;
      ctx.fillStyle='rgba(255,'+(150+s.l*4)+',60,'+(s.l/20)+')';
      ctx.fillRect(s.x,s.y,2,2);
      if(s.l<=0)sparks.splice(j,1);
    }
    // gauge
    ctx.fillStyle='#1b1f2b';ctx.beginPath();ctx.arc(320,30,16,0,6.3);ctx.fill();
    ctx.strokeStyle='#d8d4c8';ctx.lineWidth=1.5;ctx.stroke();
    var a=-2.4+(on?p:0)*0.47;
    ctx.strokeStyle='#ff6a4a';ctx.beginPath();ctx.moveTo(320,30);ctx.lineTo(320+Math.cos(a)*12,30+Math.sin(a)*12);ctx.stroke();
    // Heera watches
    var tx=on?270:250;
    dogX+=(tx-dogX)*0.03;
    var dy=100+Math.sin(t/180)*1.5;
    ctx.fillStyle='#ffd24a';ctx.beginPath();ctx.arc(dogX,dy,8,0,6.3);ctx.fill();
    ctx.fillStyle='#000';ctx.beginPath();ctx.arc(dogX-3,dy-1,1.5,0,6.3);ctx.fill();
    ctx.fillStyle='#b9b6d0';ctx.font='11px sans-serif';ctx.textAlign='center';
    ctx.fillText('Heera',dogX,dy-14);
    ctx.textAlign='left';
    ctx.fillText('hits: '+hits,10,20);
    read.textContent='Plate flatness: '+Math.round(flat/14*100)+'% (invented scale, check). Loaf squash: '+squash.toFixed(1)+' px. Valve: '+(on?'open':'closed')+'.';
    requestAnimationFrame(frame);
  }
  frame();
})();
