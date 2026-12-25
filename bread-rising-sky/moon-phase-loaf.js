(function(){
  // Add-on for bread-rising-sky: a moon over a loaf, 30-day phase cycle.
  // Needs <div id="moonbox"></div> in index.html. Does not touch script.js.
  // The loaf pun is invented. Phase names and Greek words are tagged (check).
  var box=document.getElementById('moonbox');
  if(!box)return;
  var cv=document.createElement('canvas');
  cv.width=360;cv.height=220;cv.style.width='100%';cv.style.height='auto';
  cv.style.background='#05081a';cv.style.border='1px solid #2a3158';cv.style.borderRadius='8px';
  var play=document.createElement('button');play.textContent='Play the month';
  var lab=document.createElement('label');lab.textContent=' Day ';
  var sl=document.createElement('input');sl.type='range';sl.min='0';sl.max='29';sl.value='0';
  lab.appendChild(sl);
  var msg=document.createElement('p');msg.className='stage';
  msg.textContent='The moon takes about 29.5 days to go through its phases (check). Names in Ancient Greek are given too (check).';
  box.appendChild(cv);box.appendChild(play);box.appendChild(lab);box.appendChild(msg);
  var ctx=cv.getContext('2d');
  var playing=false,last=0,frac=0;
  var names=[
    ['New moon','neomenia (check)'],
    ['Waxing crescent','mene auxomene (check)'],
    ['First quarter','proton tetarton (check)'],
    ['Waxing gibbous','amphikyrtos (check)'],
    ['Full moon','panselenos (check)'],
    ['Waning gibbous','amphikyrtos (check)'],
    ['Last quarter','teleutaion tetarton (check)'],
    ['Waning crescent','mene phthinousa (check)']
  ];
  var bands=['#ff4a4a','#ff9a3a','#ffd84a','#5ad06a','#4ab0ff','#4a60ff','#a04aff'];
  function phaseIndex(d){return Math.floor(((d+1.8)%29.5)/29.5*8)%8;}
  function drawMoon(cx,cy,r,age){
    // age 0..29.5; illumination fraction via cosine
    var p=age/29.5; // 0..1
    var waxing=p<0.5;
    var k=Math.cos(p*2*Math.PI); // 1 at new, -1 at full
    // base dark disc
    ctx.fillStyle='#1b2038';
    ctx.beginPath();ctx.arc(cx,cy,r,0,6.3);ctx.fill();
    // lit part: half disc on lit side plus/minus an ellipse
    ctx.save();
    ctx.beginPath();ctx.arc(cx,cy,r,0,6.3);ctx.clip();
    ctx.fillStyle='#f4ecc8';
    var dir=waxing?1:-1; // lit side right when waxing (north hemisphere, check)
    ctx.beginPath();
    ctx.rect(dir>0?cx:cx-r,cy-r,r,r*2);
    ctx.fill();
    // terminator ellipse
    var ex=Math.abs(k)*r;
    ctx.beginPath();ctx.ellipse(cx,cy,Math.max(0.5,ex),r,0,0,6.3);
    ctx.fillStyle=k>0?'#1b2038':'#f4ecc8';
    ctx.fill();
    ctx.restore();
    ctx.strokeStyle='#3a4268';ctx.lineWidth=1;
    ctx.beginPath();ctx.arc(cx,cy,r,0,6.3);ctx.stroke();
  }
  function lit(age){return (1-Math.cos(age/29.5*2*Math.PI))/2;}
  function draw(){
    var age=parseFloat(sl.value);
    var f=lit(age);
    ctx.fillStyle='#05081a';ctx.fillRect(0,0,360,220);
    // stars
    ctx.fillStyle='#9aa4d8';
    for(var i=0;i<30;i++){
      var sx=(i*97)%360,sy=(i*53)%110;
      ctx.fillRect(sx,sy,1.5,1.5);
    }
    drawMoon(260,60,34,age);
    // hill
    ctx.fillStyle='#2a2018';
    ctx.beginPath();ctx.moveTo(0,220);ctx.lineTo(0,170);
    ctx.quadraticCurveTo(180,140,360,175);ctx.lineTo(360,220);ctx.fill();
    // loaf, rises with lit fraction (pun, not science)
    var lw=44+f*16,lh=14+f*24;
    ctx.fillStyle='#e9cf9a';
    ctx.beginPath();ctx.ellipse(120,172,lw,lh,0,Math.PI,0);ctx.fill();
    ctx.strokeStyle='#c9a86a';ctx.lineWidth=1.5;
    for(var s=-1;s<=1;s++){
      ctx.beginPath();ctx.moveTo(120+s*16,172);ctx.lineTo(120+s*12,172-lh*0.8);ctx.stroke();
    }
    // Heera on the hill, head tilts to the moon
    var dx=210,dy=168;
    ctx.fillStyle='#ffd24a';ctx.beginPath();ctx.arc(dx,dy,8,0,6.3);ctx.fill();
    ctx.fillStyle='#000';ctx.beginPath();ctx.arc(dx+2,dy-3,1.5,0,6.3);ctx.fill();
    ctx.fillStyle='#b9b6d0';ctx.font='11px sans-serif';ctx.textAlign='center';
    ctx.fillText('Heera',dx,dy-14);
    // rainbow strip
    var lit7=Math.round(f*7);
    for(var b=0;b<7;b++){
      ctx.globalAlpha=b<lit7?1:0.2;
      ctx.fillStyle=bands[b];
      ctx.fillRect(20+b*46,200,42,8);
    }
    ctx.globalAlpha=1;
    ctx.fillStyle='#b9b6d0';ctx.textAlign='left';
    var n=names[phaseIndex(age)];
    ctx.fillText('Day '+Math.round(age)+': '+n[0],10,16);
    ctx.fillText(n[1],10,30);
    ctx.fillText('lit: '+Math.round(f*100)+'%',10,44);
  }
  function tickLoop(ts){
    if(playing&&ts-last>350){
      last=ts;
      var v=(parseInt(sl.value,10)+1)%30;
      sl.value=String(v);
      beep(v);
      draw();
    }
    requestAnimationFrame(tickLoop);
  }
  var audio=null;
  function beep(d){
    try{
      if(!audio)audio=new (window.AudioContext||window.webkitAudioContext)();
      var o=audio.createOscillator(),g=audio.createGain();
      o.type='sine';o.frequency.value=220+lit(d)*330;g.gain.value=0.001;
      o.connect(g);g.connect(audio.destination);
      var t=audio.currentTime;
      g.gain.exponentialRampToValueAtTime(0.03,t+0.02);
      g.gain.exponentialRampToValueAtTime(0.0008,t+0.3);
      o.start(t);o.stop(t+0.35);
    }catch(e){}
  }
  play.addEventListener('click',function(){
    playing=!playing;
    play.textContent=playing?'Pause':'Play the month';
  });
  sl.addEventListener('input',function(){draw();});
  draw();
  requestAnimationFrame(tickLoop);
})();
