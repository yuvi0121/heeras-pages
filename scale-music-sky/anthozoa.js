(function(){
  var c=document.getElementById('reef'),ctx=c.getContext('2d');
  var W=c.width,H=c.height;
  var say=document.getElementById('say');
  var snd=document.getElementById('snd');
  var swayBtn=document.getElementById('sway');
  var chordBtn=document.getElementById('chord');
  var droneBtn=document.getElementById('dronebtn');
  var swaying=true;
  var audio=null;
  var KINDS=[
    {name:'Sea anemone',color:'#ff8fa3',scale:[0,2,4,7,9],legs:12,note:'Anemone: major pentatonic, soft and open (made up).'},
    {name:'Stony coral',color:'#ffd27a',scale:[0,2,3,5,7,8,10],legs:6,note:'Stony coral: natural minor, six-fold like a six-armed polyp (made up, check).'},
    {name:'Soft coral',color:'#b8a2ff',scale:[0,2,4,6,8,10],legs:8,note:'Soft coral: whole tone, dreamy, eight tentacles (made up, check).'},
    {name:'Sea pen',color:'#8fe3c4',scale:[0,3,5,6,7,10],legs:8,note:'Sea pen: blues scale, a feathery colony (made up, check).'},
    {name:'Brain coral',color:'#f2a65a',scale:[0,1,3,5,7,8,10],legs:5,note:'Brain coral: Phrygian, wrinkly and moody (made up).'}
  ];
  var polyps=[];
  for(var i=0;i<KINDS.length;i++){
    polyps.push({k:KINDS[i],x:70+i*(W-140)/(KINDS.length-1),y:H-70-(i%2)*45,r:34,ph:i*1.3,glow:0,step:0});
  }
  var bubbles=[];
  for(var b=0;b<28;b++)bubbles.push({x:Math.random()*W,y:Math.random()*H,r:Math.random()*2+.5,s:Math.random()*.4+.15});

  function getAudio(){
    if(!audio)audio=new (window.AudioContext||window.webkitAudioContext)();
    if(audio.state==='suspended')audio.resume();
    return audio;
  }
  function tone(semi,dur,vol,delay){
    if(!snd.checked)return;
    try{
      var a=getAudio();
      var o=a.createOscillator(),g=a.createGain();
      o.type='sine';o.frequency.value=261.63*Math.pow(2,semi/12);
      g.gain.value=0.001;o.connect(g);g.connect(a.destination);
      var t=a.currentTime+(delay||0);
      var d=dur||0.9,v=vol||0.18;
      g.gain.setValueAtTime(0.001,t);
      g.gain.exponentialRampToValueAtTime(v,t+0.03);
      g.gain.exponentialRampToValueAtTime(0.0008,t+d);
      o.start(t);o.stop(t+d+0.05);
    }catch(e){}
  }
  function play(p,delay){
    var semi=p.k.scale[p.step%p.k.scale.length];
    p.step++;
    if(delay){setTimeout(function(){p.glow=1;},delay*1000);}else p.glow=1;
    tone(semi,0.9,0.18,delay);
    return semi;
  }

  c.addEventListener('click',function(ev){
    var r=c.getBoundingClientRect();
    var x=(ev.clientX-r.left)*W/r.width,y=(ev.clientY-r.top)*H/r.height;
    var best=-1,bd=1e9;
    polyps.forEach(function(p,i){var d=Math.hypot(p.x-x,p.y-y);if(d<bd){bd=d;best=i;}});
    if(best>=0&&bd<polyps[best].r+30){
      var p=polyps[best];
      play(p);
      say.textContent=p.k.name+' plays scale note '+(((p.step-1)%p.k.scale.length)+1)+' of '+p.k.scale.length+'. '+p.k.note;
    }
  });

  swayBtn.addEventListener('click',function(){
    swaying=!swaying;
    swayBtn.textContent='Sway: '+(swaying?'on':'off');
  });

  // Chord button: every polyp plays its next note, slightly staggered (a strummed cluster).
  chordBtn.addEventListener('click',function(){
    polyps.forEach(function(p,i){play(p,i*0.07);});
    say.textContent='All five polyps play together. The result is a cluster, not a tuned chord (made up, check).';
  });

  // Slow drone loop: each polyp steps through its scale slowly, one after another.
  var droneOn=false,droneTimer=null,droneIdx=0;
  function droneTick(){
    var p=polyps[droneIdx%polyps.length];
    var semi=p.k.scale[p.step%p.k.scale.length];
    p.step++;p.glow=1;
    tone(semi-12,2.2,0.12,0);
    say.textContent='Drone loop: '+p.k.name+' hums note '+(((p.step-1)%p.k.scale.length)+1)+'.';
    droneIdx++;
  }
  droneBtn.addEventListener('click',function(){
    droneOn=!droneOn;
    droneBtn.textContent='Slow loop: '+(droneOn?'on':'off');
    if(droneOn){droneTick();droneTimer=setInterval(droneTick,1800);}
    else{clearInterval(droneTimer);droneTimer=null;}
  });

  function drawPolyp(p,t){
    var sw=swaying?Math.sin(t/900+p.ph):0;
    ctx.fillStyle=p.k.color;
    ctx.globalAlpha=0.9;
    ctx.beginPath();ctx.ellipse(p.x,p.y+p.r*0.7,p.r*0.8,p.r*0.35,0,0,6.3);ctx.fill();
    ctx.globalAlpha=1;
    var n=p.k.legs;
    ctx.lineCap='round';
    for(var i=0;i<n;i++){
      var a=-Math.PI+((i+0.5)/n)*Math.PI;
      var len=p.r*(0.9+p.glow*0.4);
      var bend=sw*0.25+Math.sin(t/500+i)*0.05;
      var x0=p.x+Math.cos(a)*p.r*0.3,y0=p.y+Math.sin(a)*p.r*0.15;
      var x1=p.x+Math.cos(a+bend)*(p.r+len*0.7),y1=p.y+Math.sin(a+bend)*(p.r+len*0.7);
      ctx.strokeStyle=p.k.color;ctx.lineWidth=4;
      ctx.beginPath();ctx.moveTo(x0,y0);ctx.quadraticCurveTo((x0+x1)/2+sw*6,(y0+y1)/2,x1,y1);ctx.stroke();
      ctx.fillStyle='#fff6d6';
      ctx.beginPath();ctx.arc(x1,y1,2.5+p.glow*3,0,6.3);ctx.fill();
    }
    ctx.fillStyle='#4a1030';
    ctx.beginPath();ctx.ellipse(p.x,p.y+p.r*0.15,p.r*0.28,p.r*0.14,0,0,6.3);ctx.fill();
    if(p.glow>0.05){
      ctx.fillStyle='rgba(255,246,200,'+(p.glow*0.28)+')';
      ctx.beginPath();ctx.arc(p.x,p.y,p.r*2,0,6.3);ctx.fill();
    }
    ctx.fillStyle='#cfe5ee';ctx.font='12px sans-serif';ctx.textAlign='center';
    ctx.fillText(p.k.name,p.x,p.y+p.r*1.35);
  }
  function frame(){
    var t=Date.now();
    var g=ctx.createLinearGradient(0,0,0,H);
    g.addColorStop(0,'#0b3a5a');g.addColorStop(1,'#04111d');
    ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
    for(var r=0;r<4;r++){
      ctx.fillStyle='rgba(180,230,255,0.04)';
      ctx.beginPath();
      var rx=80+r*190+Math.sin(t/3000+r)*20;
      ctx.moveTo(rx,0);ctx.lineTo(rx+60,0);ctx.lineTo(rx+160,H);ctx.lineTo(rx+20,H);ctx.fill();
    }
    bubbles.forEach(function(b){
      b.y-=b.s;if(b.y<-5){b.y=H+5;b.x=Math.random()*W;}
      ctx.fillStyle='rgba(200,235,255,0.35)';
      ctx.beginPath();ctx.arc(b.x,b.y,b.r,0,6.3);ctx.fill();
    });
    ctx.fillStyle='#2a3b3e';ctx.fillRect(0,H-26,W,26);
    polyps.forEach(function(p){p.glow*=0.94;drawPolyp(p,t);});
    requestAnimationFrame(frame);
  }
  frame();
})();
