(function(){
  // Add-on for bread-rising-sky: a musical scale ladder, one note per star.
  // Needs <div id="scalebox"></div> in index.html. Does not touch script.js.
  // Idea: Musical scale + Rainbow. Eight rungs, one rainbow colour each, rising like dough.
  // All real-world claims are tagged (check).
  var box=document.getElementById('scalebox');
  if(!box)return;
  var mris=document.getElementById('mris');
  var mcru=document.getElementById('mcru');
  var scales={
    'Major':[0,2,4,5,7,9,11,12],
    'Natural minor':[0,2,3,5,7,8,10,12],
    'Pentatonic':[0,2,4,7,9,12,14,16],
    'Whole tone':[0,2,4,6,8,10,12,14]
  };
  var colors=['#ff4a4a','#ff9a3a','#ffd84a','#5fd45f','#4ab4ff','#5a6aff','#a05aff','#ff7ad0'];
  var cv=document.createElement('canvas');
  cv.width=360;cv.height=170;cv.style.width='100%';cv.style.height='auto';
  cv.style.background='#05081a';cv.style.border='1px solid #2a3158';cv.style.borderRadius='8px';
  cv.style.touchAction='manipulation';
  var sel=document.createElement('select');
  Object.keys(scales).forEach(function(k){var o=document.createElement('option');o.value=k;o.textContent=k;sel.appendChild(o);});
  var up=document.createElement('button');up.textContent='Climb the scale';
  var lab=document.createElement('label');lab.textContent=' Root pitch ';
  var root=document.createElement('input');root.type='range';root.min='0';root.max='11';root.value='0';
  lab.appendChild(root);
  var msg=document.createElement('p');msg.className='stage';
  msg.textContent='A musical scale is a set of notes in order of pitch; most Western scales climb in steps up to the octave, where the frequency is doubled (check). Tap a star, or climb them all.';
  box.appendChild(cv);box.appendChild(sel);box.appendChild(up);box.appendChild(lab);box.appendChild(msg);
  var ctx=cv.getContext('2d');
  var audio=null,lit=-1,litT=0,climbing=false,climbI=0,climbT=0,dogI=0,dogY=150,dogX=30;
  function pct(el){return el?(parseFloat(el.style.width)||0)/100:0;}
  function freq(semi){
    // C4 is about 261.6 Hz, twelve equal steps per octave (check)
    return 261.63*Math.pow(2,(parseInt(root.value,10)+semi)/12);
  }
  function play(i){
    var s=scales[sel.value][i];
    lit=i;litT=Date.now();dogI=i;
    try{
      if(!audio)audio=new (window.AudioContext||window.webkitAudioContext)();
      var o=audio.createOscillator(),g=audio.createGain(),f=audio.createBiquadFilter();
      var cru=pct(mcru);
      o.type='triangle';o.frequency.value=freq(s);
      f.type='lowpass';f.frequency.value=4000-cru*3000;
      g.gain.value=0.001;
      o.connect(f);f.connect(g);g.connect(audio.destination);
      var t=audio.currentTime;
      g.gain.exponentialRampToValueAtTime(0.12,t+0.02);
      g.gain.exponentialRampToValueAtTime(0.001,t+0.55);
      o.start(t);o.stop(t+0.6);
    }catch(e){}
    msg.textContent=sel.value+', note '+(i+1)+' of 8: '+Math.round(freq(s))+' Hz at this root (check). Gap from the last note: '+(i>0?(s-scales[sel.value][i-1]):0)+' semitones.';
  }
  function layout(){
    var out=[];
    for(var i=0;i<8;i++)out.push({x:34+i*42,y:140-i*16});
    return out;
  }
  cv.addEventListener('click',function(e){
    var r=cv.getBoundingClientRect();
    var x=(e.clientX-r.left)*360/r.width,y=(e.clientY-r.top)*170/r.height;
    var p=layout(),best=-1,bd=26;
    for(var i=0;i<8;i++){
      var dx=p[i].x-x,dy=p[i].y-y,d=Math.sqrt(dx*dx+dy*dy);
      if(d<bd){bd=d;best=i;}
    }
    if(best>=0&&!climbing)play(best);
  });
  up.addEventListener('click',function(){
    if(climbing)return;
    climbing=true;climbI=0;climbT=0;up.textContent='Climbing...';
  });
  sel.addEventListener('change',function(){
    msg.textContent=sel.value+' chosen. Different scales space the stars differently, so the ladder changes shape (check).';
  });
  function frame(){
    var t=Date.now();
    var ris=pct(mris),cru=pct(mcru);
    if(climbing&&t-climbT>380){
      climbT=t;
      if(climbI<8){play(climbI);climbI++;}
      else{climbing=false;up.textContent='Climb the scale';}
    }
    ctx.fillStyle='#05081a';ctx.fillRect(0,0,360,170);
    var p=layout();
    var sc=scales[sel.value];
    // dough-high ground: the hill grows as the dough rises
    var hill=10+ris*30;
    ctx.fillStyle=cru>0.3?'#6a4420':'#3a2c24';
    ctx.beginPath();ctx.moveTo(0,170);ctx.lineTo(0,170-hill);
    ctx.quadraticCurveTo(180,170-hill-18,360,170-hill);ctx.lineTo(360,170);ctx.fill();
    // connecting rainbow line
    ctx.lineWidth=2;
    for(var i=0;i<7;i++){
      ctx.strokeStyle=colors[i];ctx.globalAlpha=0.5;
      ctx.beginPath();ctx.moveTo(p[i].x,p[i].y);ctx.lineTo(p[i+1].x,p[i+1].y);ctx.stroke();
    }
    ctx.globalAlpha=1;
    for(var j=0;j<8;j++){
      var on=(lit===j&&t-litT<500);
      var r=on?11:7;
      ctx.fillStyle=colors[j];
      ctx.globalAlpha=on?1:0.75;
      ctx.beginPath();ctx.arc(p[j].x,p[j].y,r,0,6.3);ctx.fill();
      ctx.globalAlpha=1;
      ctx.fillStyle='#e8e6f5';ctx.font='10px sans-serif';ctx.textAlign='center';
      ctx.fillText(String(sc[j]),p[j].x,p[j].y-14);
    }
    // Heera hops to the lit rung
    var tx=p[dogI].x-10,ty=p[dogI].y+14;
    dogX+=(tx-dogX)*0.12;dogY+=(ty-dogY)*0.12;
    ctx.fillStyle='#ffd24a';ctx.beginPath();ctx.arc(dogX,dogY,8,0,6.3);ctx.fill();
    ctx.fillStyle='#000';ctx.beginPath();ctx.arc(dogX+3,dogY-1,1.5,0,6.3);ctx.fill();
    ctx.fillStyle='#b9b6d0';ctx.font='11px sans-serif';ctx.textAlign='center';
    ctx.fillText('Heera',dogX,dogY-13);
    ctx.textAlign='left';ctx.fillStyle='#8a8fb0';
    ctx.fillText('numbers = semitones above the root (check)',8,14);
    requestAnimationFrame(frame);
  }
  frame();
})();
