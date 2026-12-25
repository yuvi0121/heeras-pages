(function(){
  // Add-on for bread-rising-sky: a Doppler pass-by card for the train horn.
  // Needs <div id="dopplerbox"></div> in index.html. Does not touch script.js or train-horn.js.
  // The numbers are invented for play. Real-world claims are tagged (check).
  var box=document.getElementById('dopplerbox');
  if(!box)return;
  var mcru=document.getElementById('mcru');
  var cv=document.createElement('canvas');
  cv.width=360;cv.height=120;cv.style.width='100%';cv.style.height='auto';
  cv.style.background='#05081a';cv.style.border='1px solid #2a3158';cv.style.borderRadius='8px';
  var go=document.createElement('button');go.textContent='Send a train past';
  var lab=document.createElement('label');lab.textContent=' Train speed ';
  var spd=document.createElement('input');spd.type='range';spd.min='1';spd.max='10';spd.value='5';
  lab.appendChild(spd);
  var msg=document.createElement('p');msg.className='stage';
  msg.textContent='A horn sounds higher while the train comes toward you and lower once it has passed. This is called the Doppler effect (check).';
  var read=document.createElement('p');read.className='stage';
  box.appendChild(cv);box.appendChild(go);box.appendChild(lab);box.appendChild(msg);box.appendChild(read);
  var ctx=cv.getContext('2d');
  var running=false,tx=-60,audio=null,osc=null,gain=null,filt=null,waves=[],lastWave=0,dogX=300,dogRun=0;
  var BASE=300;      // invented horn pitch in Hz
  var SOUND=340;     // rough speed of sound, m/s (check)
  var OBS=200;       // listener x on the canvas
  function pct(el){return el?(parseFloat(el.style.width)||0)/100:0;}
  function startSound(){
    try{
      if(!audio)audio=new (window.AudioContext||window.webkitAudioContext)();
      osc=audio.createOscillator();gain=audio.createGain();filt=audio.createBiquadFilter();
      osc.type='sawtooth';osc.frequency.value=BASE;
      filt.type='lowpass';filt.frequency.value=2400-pct(mcru)*1800;
      gain.gain.value=0.0008;
      osc.connect(filt);filt.connect(gain);gain.connect(audio.destination);
      gain.gain.exponentialRampToValueAtTime(0.05,audio.currentTime+0.1);
      osc.start();
    }catch(e){osc=null;}
  }
  function stopSound(){
    try{
      if(osc&&audio){
        gain.gain.exponentialRampToValueAtTime(0.0008,audio.currentTime+0.15);
        osc.stop(audio.currentTime+0.2);
      }
    }catch(e){}
    osc=null;
  }
  go.addEventListener('click',function(){
    if(running)return;
    running=true;tx=-60;waves=[];dogRun=1;
    startSound();
    msg.textContent='The train rolls in. Listen for the pitch to drop as it passes the dog (check).';
  });
  function frame(){
    var t=Date.now();
    var s=parseInt(spd.value,10);
    var v=s*6;                   // invented train speed in m/s for the formula
    ctx.fillStyle='#05081a';ctx.fillRect(0,0,360,120);
    // track
    ctx.fillStyle='#3a2c24';ctx.fillRect(0,86,360,10);
    ctx.fillStyle='#6a6f7a';
    for(var i=0;i<18;i++)ctx.fillRect(i*22+((t/40)%22)*0,88,12,2);
    // listener spot
    ctx.fillStyle='#8a90a0';ctx.fillRect(OBS-2,96,4,10);
    var f=BASE;
    if(running){
      tx+=s*0.9;
      // Doppler on a line: f = f0 * c / (c - v) approaching, c / (c + v) receding (check)
      var dir=(tx<OBS)?1:-1;
      f=BASE*SOUND/(SOUND-dir*v);
      if(osc&&audio){
        try{osc.frequency.setTargetAtTime(f,audio.currentTime,0.03);}catch(e){}
      }
      if(t-lastWave>120){
        waves.push({x:tx,r:2,l:40});lastWave=t;
      }
      if(tx>OBS+30)dogRun=-1;
      if(tx>440){
        running=false;stopSound();dogRun=0;
        msg.textContent='The train is gone and the pitch settles. Send another? (check)';
      }
    }
    // sound rings that expand
    for(var j=waves.length-1;j>=0;j--){
      var w=waves[j];w.r+=2.2;w.l--;
      ctx.strokeStyle='rgba(255,210,74,'+(w.l/40*0.5)+')';ctx.lineWidth=1;
      ctx.beginPath();ctx.arc(w.x,80,w.r,0,6.3);ctx.stroke();
      if(w.l<=0)waves.splice(j,1);
    }
    // locomotive and loaf car
    if(running||tx>-60){
      ctx.fillStyle='#2a3350';ctx.fillRect(tx,60,40,24);
      ctx.fillStyle='#c9a24a';ctx.fillRect(tx+28,50,10,12);
      ctx.fillStyle='#ffe9a8';ctx.beginPath();ctx.arc(tx+40,72,3,0,6.3);ctx.fill();
      ctx.fillStyle='#555a66';ctx.beginPath();ctx.arc(tx+10,86,5,0,6.3);ctx.arc(tx+30,86,5,0,6.3);ctx.fill();
      ctx.fillStyle='#3a2c24';ctx.fillRect(tx-34,66,30,18);
      ctx.fillStyle='#e9cf9a';ctx.beginPath();ctx.ellipse(tx-19,66,13,8,0,Math.PI,0);ctx.fill();
      ctx.fillStyle='#555a66';ctx.beginPath();ctx.arc(tx-26,86,4,0,6.3);ctx.arc(tx-12,86,4,0,6.3);ctx.fill();
    }
    // Heera by the track: flinches back, then peeks
    var target=running?(tx<OBS?OBS+90:OBS+60):OBS+100;
    dogX+=(target-dogX)*0.04;
    var dy=100+Math.sin(t/200)*1.2;
    ctx.fillStyle='#ffd24a';ctx.beginPath();ctx.arc(dogX,dy,8,0,6.3);ctx.fill();
    ctx.fillStyle='#000';ctx.beginPath();ctx.arc(dogX-3,dy-1,1.5,0,6.3);ctx.fill();
    ctx.fillStyle='#b9b6d0';ctx.font='11px sans-serif';ctx.textAlign='center';
    ctx.fillText('Heera',dogX,dy-14);
    ctx.textAlign='left';
    // pitch bar
    ctx.fillStyle='#1b1f2b';ctx.fillRect(10,10,120,8);
    var frac=Math.max(0,Math.min(1,(f-200)/300));
    ctx.fillStyle=f>BASE+2?'#ff8a5a':(f<BASE-2?'#6a9aff':'#ffd24a');
    ctx.fillRect(10,10,120*frac,8);
    ctx.fillStyle='#b9b6d0';ctx.fillText(Math.round(f)+' Hz',138,18);
    read.textContent='Horn pitch heard: '+Math.round(f)+' Hz (resting '+BASE+' Hz, invented). Train speed '+v+' m/s (invented). Crust dulls the tone: '+Math.round(pct(mcru)*100)+'% (check).';
    requestAnimationFrame(frame);
  }
  frame();
})();
