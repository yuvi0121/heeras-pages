(function(){
  var c=document.getElementById('shelf'),ctx=c.getContext('2d');
  var W=c.width,H=c.height;
  var say=document.getElementById('say');
  var snd=document.getElementById('snd');
  var warmEl=document.getElementById('warm');
  var autoBtn=document.getElementById('auto');
  var audio=null;
  // each jar has a made-up scale (semitones above middle C)
  var JARS=[
    {name:'Apple jar',color:'#e6b84a',scale:[0,2,4,7,9],note:'Apple jar: major pentatonic (made up).'},
    {name:'Wine jar',color:'#c0506a',scale:[0,2,3,5,7,8,10],note:'Wine jar: natural minor (made up).'},
    {name:'Rice jar',color:'#e8e0c0',scale:[0,2,4,6,8,10],note:'Rice jar: whole tone (made up).'},
    {name:'Malt jar',color:'#b0793a',scale:[0,3,5,6,7,10],note:'Malt jar: blues scale (made up).'}
  ];
  var jars=[];
  for(var i=0;i<JARS.length;i++){
    jars.push({k:JARS[i],x:100+i*170,y:H-60,w:90,h:140,step:0,glow:0,bubbles:[]});
  }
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
      o.type='triangle';o.frequency.value=261.63*Math.pow(2,semi/12);
      g.gain.value=0.001;o.connect(g);g.connect(a.destination);
      var t=a.currentTime;
      g.gain.setValueAtTime(0.001,t);
      g.gain.exponentialRampToValueAtTime(vol,t+0.02);
      g.gain.exponentialRampToValueAtTime(0.0008,t+dur);
      o.start(t);o.stop(t+dur+0.05);
    }catch(e){}
  }
  function warmth(){return parseInt(warmEl.value,10);}
  function pop(j){
    var w=warmth();
    var semi=j.k.scale[j.step%j.k.scale.length]+(w>=7?12:0)+(w<=2?-12:0);
    j.step++;j.glow=1;
    tone(semi,0.5,0.16);
    j.bubbles.push({x:j.x+Math.random()*j.w*0.6-j.w*0.3,y:j.y-20,r:3+Math.random()*4});
    return semi;
  }
  c.addEventListener('click',function(ev){
    var r=c.getBoundingClientRect();
    var x=(ev.clientX-r.left)*W/r.width,y=(ev.clientY-r.top)*H/r.height;
    jars.forEach(function(j){
      if(x>j.x-j.w/2&&x<j.x+j.w/2&&y>j.y-j.h&&y<j.y){
        pop(j);
        say.textContent=j.k.name+' pops note '+(((j.step-1)%j.k.scale.length)+1)+' of '+j.k.scale.length+'. '+j.k.note+' Warmth '+warmth()+'.';
      }
    });
  });
  var autoOn=false,autoT=null;
  function autoTick(){
    var j=jars[Math.floor(Math.random()*jars.length)];
    pop(j);
  }
  function scheduleAuto(){
    if(!autoOn)return;
    var delay=1400-warmth()*110;
    autoT=setTimeout(function(){autoTick();scheduleAuto();},delay);
  }
  autoBtn.addEventListener('click',function(){
    autoOn=!autoOn;
    autoBtn.textContent='Auto bubbles: '+(autoOn?'on':'off');
    clearTimeout(autoT);
    if(autoOn){scheduleAuto();say.textContent='Warmer jars bubble faster and play higher.';}
  });
  function drawJar(j){
    var w=warmth();
    ctx.fillStyle='rgba(255,255,255,0.08)';
    ctx.fillRect(j.x-j.w/2,j.y-j.h,j.w,j.h);
    var level=j.h*0.7;
    ctx.fillStyle=j.k.color;ctx.globalAlpha=0.75;
    ctx.fillRect(j.x-j.w/2+3,j.y-level,j.w-6,level-3);
    ctx.globalAlpha=1;
    ctx.strokeStyle='#f3e6c8';ctx.lineWidth=2;
    ctx.strokeRect(j.x-j.w/2,j.y-j.h,j.w,j.h);
    ctx.fillStyle='#8a5c22';ctx.fillRect(j.x-j.w/2-4,j.y-j.h-8,j.w+8,8);
    if(j.glow>0.05){
      ctx.fillStyle='rgba(255,230,150,'+(j.glow*0.3)+')';
      ctx.beginPath();ctx.arc(j.x,j.y-j.h/2,j.w*1.1,0,6.3);ctx.fill();
    }
    // steam when warm
    if(w>=6){
      ctx.strokeStyle='rgba(255,240,210,'+(0.12+w*0.02)+')';ctx.lineWidth=2;
      var t=Date.now()/400;
      for(var s=0;s<3;s++){
        ctx.beginPath();
        var sx=j.x-20+s*20;
        ctx.moveTo(sx,j.y-j.h-12);
        ctx.quadraticCurveTo(sx+Math.sin(t+s)*8,j.y-j.h-30,sx,j.y-j.h-48);
        ctx.stroke();
      }
    }
    ctx.fillStyle='#f3e6c8';ctx.font='12px sans-serif';ctx.textAlign='center';
    ctx.fillText(j.k.name,j.x,j.y+16);
    // bubbles
    j.bubbles=j.bubbles.filter(function(b){return b.y>j.y-level-10;});
    j.bubbles.forEach(function(b){
      b.y-=0.6+w*0.15;
      ctx.fillStyle='rgba(255,250,220,0.6)';
      ctx.beginPath();ctx.arc(b.x,b.y,b.r,0,6.3);ctx.fill();
    });
  }
  function frame(){
    ctx.fillStyle='#2a1c0e';ctx.fillRect(0,0,W,H);
    ctx.fillStyle='#5a3a14';ctx.fillRect(0,H-60,W,60);
    ctx.fillStyle='#74491a';ctx.fillRect(0,H-62,W,4);
    jars.forEach(function(j){j.glow*=0.92;drawJar(j);});
    requestAnimationFrame(frame);
  }
  frame();
})();
