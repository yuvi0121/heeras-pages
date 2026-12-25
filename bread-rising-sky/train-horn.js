(function(){
  // Add-on for bread-rising-sky: a train horn card. Hold the horn, play the classic long-long-short-long
  // crossing pattern, and watch a loaf-shaped freight car roll through the night. Rainbow bands light up
  // as the pitch rises. Needs <div id="hornbox"></div> in index.html. Does not touch script.js.
  // Everything here is invented for play; real-world claims are tagged (check).
  var box=document.getElementById('hornbox');
  if(!box)return;
  var mris=document.getElementById('mris');
  var mcru=document.getElementById('mcru');
  var cv=document.createElement('canvas');
  cv.width=360;cv.height=150;cv.style.width='100%';cv.style.height='auto';
  cv.style.background='#05081a';cv.style.border='1px solid #2a3158';cv.style.borderRadius='8px';
  var hold=document.createElement('button');hold.textContent='Hold to blow the horn';
  var cross=document.createElement('button');cross.textContent='Play crossing signal';
  var lab=document.createElement('label');lab.textContent=' Chord notes ';
  var chord=document.createElement('input');chord.type='range';chord.min='1';chord.max='4';chord.value='3';
  lab.appendChild(chord);
  var msg=document.createElement('p');msg.className='stage';
  msg.textContent='A train horn is a loud air horn on a locomotive. Many horns are said to sound several notes at once, like a chord (check). In North America the crossing signal is often described as two long, one short, one long (check). Press J to hold the horn.';
  var read=document.createElement('p');read.className='stage';
  box.appendChild(cv);box.appendChild(hold);box.appendChild(cross);box.appendChild(lab);box.appendChild(msg);box.appendChild(read);
  var ctx=cv.getContext('2d');
  var audio=null,voices=[],blowing=false,level=0,trainX=-120,trainOn=false,dogX=60,rings=[];
  var bands=['#ff4a4a','#ff9a3a','#ffd84a','#6adf6a','#4ab8ff','#6a6aff','#b06aff'];
  var base=[196,247,294,370]; // invented chord, roughly a G major-ish stack (check)
  var pattern=[[0,0.9],[1.1,0.9],[2.2,0.35],[2.85,1.5]];
  var patT0=0,patOn=false,played=0;
  function pct(el){return el?(parseFloat(el.style.width)||0)/100:0;}
  function ensure(){
    if(!audio){try{audio=new (window.AudioContext||window.webkitAudioContext)();}catch(e){}}
  }
  function start(){
    if(blowing)return;
    ensure();if(!audio)return;
    blowing=true;
    var n=parseInt(chord.value,10);
    var cru=pct(mcru);
    voices=[];
    for(var i=0;i<n;i++){
      var o=audio.createOscillator(),g=audio.createGain(),f=audio.createBiquadFilter();
      o.type='sawtooth';
      o.frequency.value=base[i]*(1+i*0.002); // slight detune beat
      f.type='lowpass';f.frequency.value=1400-cru*700; // darker crust, duller horn
      g.gain.value=0.0008;
      o.connect(f);f.connect(g);g.connect(audio.destination);
      var t=audio.currentTime;
      g.gain.exponentialRampToValueAtTime(0.05/Math.sqrt(n),t+0.05);
      o.start(t);
      voices.push({o:o,g:g});
    }
    rings.push({r:6,a:1});
  }
  function stop(){
    if(!blowing)return;
    blowing=false;
    var t=audio?audio.currentTime:0;
    voices.forEach(function(v){
      try{v.g.gain.exponentialRampToValueAtTime(0.0005,t+0.12);v.o.stop(t+0.15);}catch(e){}
    });
    voices=[];
  }
  hold.addEventListener('mousedown',start);
  hold.addEventListener('mouseup',stop);
  hold.addEventListener('mouseleave',stop);
  hold.addEventListener('touchstart',function(e){e.preventDefault();start();});
  hold.addEventListener('touchend',function(e){e.preventDefault();stop();});
  document.addEventListener('keydown',function(e){
    var k=(e.key||'').toLowerCase();
    if(k==='j'&&!e.repeat&&!e.ctrlKey&&!e.metaKey&&!e.altKey){
      var tag=(e.target&&e.target.tagName)||'';
      if(tag==='INPUT'||tag==='TEXTAREA')return;
      start();
    }
  });
  document.addEventListener('keyup',function(e){
    if((e.key||'').toLowerCase()==='j')stop();
  });
  cross.addEventListener('click',function(){
    if(patOn)return;
    patOn=true;patT0=Date.now();played=0;trainOn=true;trainX=-130;
    msg.textContent='Long, long, short, long: the train says it is coming through the crossing (check). Heera sits very still.';
  });
  function frame(){
    var t=Date.now();
    var ris=pct(mris),cru=pct(mcru);
    if(patOn){
      var el=(t-patT0)/1000,want=false;
      for(var i=0;i<pattern.length;i++){
        if(el>=pattern[i][0]&&el<pattern[i][0]+pattern[i][1])want=true;
      }
      if(want&&!blowing)start();
      if(!want&&blowing&&!hold.matches(':active'))stop();
      if(el>5){patOn=false;stop();msg.textContent='The train has passed. Quiet again (check).';}
    }
    if(blowing){level=Math.min(1,level+0.15);}else{level=Math.max(0,level-0.06);}
    if(blowing&&t%7<2)rings.push({r:8,a:0.8});
    if(trainOn){trainX+=1.6+level*0.4;if(trainX>420){trainOn=false;}}
    ctx.fillStyle='#05081a';ctx.fillRect(0,0,360,150);
    // rainbow bands behind the horn: light up with level and chord notes
    var n=parseInt(chord.value,10);
    for(var b=0;b<7;b++){
      var lit=level*(0.25+0.15*n)*(b<n*1.8?1:0.35);
      ctx.fillStyle=bands[b];ctx.globalAlpha=Math.min(0.65,0.1+lit*0.6);
      ctx.fillRect(0,10+b*6,360,5);
    }
    ctx.globalAlpha=1;
    // track + ground
    ctx.fillStyle='#2b241f';ctx.fillRect(0,118,360,32);
    ctx.fillStyle='#6a6e78';ctx.fillRect(0,112,360,3);
    for(var s=0;s<360;s+=18){ctx.fillStyle='#3a2c24';ctx.fillRect(s,115,8,6);}
    // locomotive with horn on the roof
    var tx=trainX;
    ctx.fillStyle='#2d3350';ctx.fillRect(tx,82,70,30);
    ctx.fillStyle='#c9a24a';ctx.fillRect(tx+50,70,22,42);
    ctx.fillStyle='#8ac4ff';ctx.fillRect(tx+54,76,14,10);
    ctx.fillStyle='#555a66';ctx.fillRect(tx+20,74,10,8); // horn
    ctx.beginPath();ctx.moveTo(tx+20,74);ctx.lineTo(tx+10,70);ctx.lineTo(tx+10,80);ctx.fill();
    ctx.fillStyle='#111';[10,32,56].forEach(function(w){ctx.beginPath();ctx.arc(tx+w,112,6,0,6.3);ctx.fill();});
    // loaf freight car
    var cx=tx-78;
    ctx.fillStyle='#4a392e';ctx.fillRect(cx,90,70,22);
    var lw=18+ris*12;
    ctx.fillStyle=cru>0.3?'#b8762f':'#f3e2bd';
    ctx.beginPath();ctx.ellipse(cx+35,90,lw,8+ris*5,0,Math.PI,0);ctx.fill();
    ctx.fillStyle='#111';[12,58].forEach(function(w){ctx.beginPath();ctx.arc(cx+w,112,6,0,6.3);ctx.fill();});
    // sound rings from the horn
    for(var j=rings.length-1;j>=0;j--){
      var r=rings[j];r.r+=2.5;r.a-=0.03;
      ctx.strokeStyle='rgba(255,230,160,'+Math.max(0,r.a)+')';ctx.lineWidth=1.5;
      ctx.beginPath();ctx.arc(tx+25,76,r.r,-0.9,0.9);ctx.stroke();
      if(r.a<=0)rings.splice(j,1);
    }
    // Heera: ears flatten (moves away) when the horn is loud
    var tdog=blowing?320:90;
    dogX+=(tdog-dogX)*0.04;
    var dy=104+Math.sin(t/200)*1.5;
    ctx.fillStyle='#ffd24a';ctx.beginPath();ctx.arc(dogX,dy,8,0,6.3);ctx.fill();
    ctx.fillStyle='#000';ctx.beginPath();ctx.arc(dogX+(blowing?-3:3),dy-1,1.5,0,6.3);ctx.fill();
    ctx.fillStyle='#b9b6d0';ctx.font='11px sans-serif';ctx.textAlign='center';
    ctx.fillText(blowing?'Heera (ears back)':'Heera',dogX,dy-14);
    ctx.textAlign='left';
    ctx.fillText('notes: '+n,10,145);
    read.textContent='Horn: '+(blowing?'blowing':'quiet')+'. Chord notes: '+n+'. Crust '+(cru>0.3?'is dark, so the horn sounds duller':'is pale, so the horn is bright')+' (invented link, check). Horn level: '+Math.round(level*100)+'%.';
    requestAnimationFrame(frame);
  }
  frame();
})();
