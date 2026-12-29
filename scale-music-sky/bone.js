(function(){
  var c=document.getElementById('bone'),ctx=c.getContext('2d');
  var W=c.width,H=c.height;
  var say=document.getElementById('say');
  var snd=document.getElementById('snd');
  var audio=null;
  // made-up scale: 9 spots along the bone
  var SCALE=[0,2,3,5,7,8,10,12,14];
  var NAMES=['left knob low','left knob','neck','shaft','middle','shaft','neck','right knob','right knob high'];
  var X0=110,X1=W-110,CY=H/2;
  var glow=[];
  for(var i=0;i<SCALE.length;i++)glow.push(0);
  function getAudio(){
    if(!audio)audio=new (window.AudioContext||window.webkitAudioContext)();
    if(audio.state==='suspended')audio.resume();
    return audio;
  }
  function tone(semi,dur,vol){
    if(!snd.checked)return;
    try{
      var a=getAudio();
      var o=a.createOscillator(),g=a.createGain();
      o.type='triangle';o.frequency.value=196*Math.pow(2,semi/12);
      g.gain.value=0.001;o.connect(g);g.connect(a.destination);
      var t=a.currentTime;
      g.gain.setValueAtTime(0.001,t);
      g.gain.exponentialRampToValueAtTime(vol,t+0.02);
      g.gain.exponentialRampToValueAtTime(0.0008,t+dur);
      o.start(t);o.stop(t+dur+0.05);
    }catch(e){}
  }
  function spotX(i){return X0+(X1-X0)*i/(SCALE.length-1);}
  function play(i){
    glow[i]=1;
    tone(SCALE[i],0.7,0.2);
    say.textContent='Spot '+(i+1)+' of '+SCALE.length+' ('+NAMES[i]+'): note '+SCALE[i]+' semitones above the base.';
  }
  c.addEventListener('click',function(ev){
    var r=c.getBoundingClientRect();
    var x=(ev.clientX-r.left)*W/r.width;
    var best=0,bd=1e9;
    for(var i=0;i<SCALE.length;i++){
      var d=Math.abs(spotX(i)-x);
      if(d<bd){bd=d;best=i;}
    }
    play(best);
  });
  document.getElementById('gnaw').addEventListener('click',function(){
    for(var i=0;i<SCALE.length;i++){
      (function(k){setTimeout(function(){play(k);},k*260);})(i);
    }
  });
  document.getElementById('back').addEventListener('click',function(){location.href='hub.html';});
  function drawBone(){
    ctx.fillStyle='#efe5cc';
    ctx.strokeStyle='#bfb190';ctx.lineWidth=3;
    // shaft
    ctx.beginPath();ctx.rect(X0,CY-22,X1-X0,44);ctx.fill();ctx.stroke();
    // knobs
    var ends=[X0,X1];
    for(var e=0;e<2;e++){
      var x=ends[e],s=e===0?-1:1;
      ctx.beginPath();ctx.arc(x+s*8,CY-30,26,0,6.3);ctx.fill();ctx.stroke();
      ctx.beginPath();ctx.arc(x+s*8,CY+30,26,0,6.3);ctx.fill();ctx.stroke();
    }
    // cover seam
    ctx.fillStyle='#efe5cc';ctx.fillRect(X0-4,CY-20,X1-X0+8,40);
  }
  function frame(){
    ctx.fillStyle='#2a241a';ctx.fillRect(0,0,W,H);
    drawBone();
    for(var i=0;i<SCALE.length;i++){
      var x=spotX(i);
      glow[i]*=0.93;
      var r=7+glow[i]*10;
      ctx.fillStyle=glow[i]>0.05?'rgba(255,210,74,'+(0.4+glow[i]*0.6)+')':'#a89a78';
      ctx.beginPath();ctx.arc(x,CY,r,0,6.3);ctx.fill();
    }
    requestAnimationFrame(frame);
  }
  frame();
})();
