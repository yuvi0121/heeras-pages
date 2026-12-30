(function(){
  var c=document.getElementById('c'),ctx=c.getContext('2d');
  var W=c.width,H=c.height;
  var status=document.getElementById('status'),scoreEl=document.getElementById('score');
  var windEl=document.getElementById('wind'),powerEl=document.getElementById('power');
  var modeEl=document.getElementById('mode'),kindEl=document.getElementById('kind');
  var heatEl=document.getElementById('heat'),driftEl=document.getElementById('drift'),dayEl=document.getElementById('day');
  var sources=[]; // {x,y,hue,fast,star,p:[]}
  var dog={x:80,y:H-60,heading:0,sniffing:false,trail:[],cast:1,lost:0,found:0,stars:0};
  var stars=[];
  for(var i=0;i<70;i++){stars.push({x:Math.random()*W,y:Math.random()*(H*0.6),r:Math.random()*1.4+.3,t:Math.random()*6});}
  var audio=null;
  var tick=0;
  var windPhase=Math.random()*6.28;
  var heatCols=36,heatRows=21,heat=[];
  var sparkles=[];
  function beep(f){
    try{
      if(!audio)audio=new (window.AudioContext||window.webkitAudioContext)();
      var o=audio.createOscillator(),g=audio.createGain();
      o.type='sine';o.frequency.value=f;
      g.gain.value=0.001;
      o.connect(g);g.connect(audio.destination);
      var t=audio.currentTime;
      g.gain.exponentialRampToValueAtTime(0.12,t+0.02);
      g.gain.exponentialRampToValueAtTime(0.0008,t+0.35);
      o.start(t);o.stop(t+0.4);
    }catch(e){}
  }
  function updateScore(){
    scoreEl.textContent='Found: '+dog.found+' | Day stars sniffed out: '+dog.stars;
  }
  c.addEventListener('click',function(ev){
    var r=c.getBoundingClientRect();
    var x=(ev.clientX-r.left)*W/r.width,y=(ev.clientY-r.top)*H/r.height;
    if(sources.length>=3)sources.shift();
    var isStar=dayEl.checked;
    sources.push({x:x,y:y,hue:isStar?50:Math.floor(Math.random()*360),fast:kindEl.value==='fast',star:isStar,p:[]});
    beep(220+Math.random()*440);
    status.textContent=isStar?'A day star hides here, unseen. '+sources.length+' hidden.':'A scent drifts from here. '+sources.length+' scent(s) in the sky.';
  });
  document.getElementById('clear').addEventListener('click',function(){
    sources=[];dog.sniffing=false;dog.trail=[];sparkles=[];
    status.textContent='Sky is clear. Tap to release a scent.';
  });
  document.getElementById('reset').addEventListener('click',function(){
    dog.found=0;dog.stars=0;updateScore();
    status.textContent='Score reset.';
  });
  document.getElementById('sniff').addEventListener('click',function(){
    if(!sources.length){status.textContent='Nothing to sniff yet. Tap the sky first.';return;}
    dog.sniffing=true;dog.trail=[];dog.lost=0;dog.heading=Math.random()*6.28;
    status.textContent=modeEl.value==='nose'?'Sniffing... reading the plume.':'Looking around... (sight mode: it only trusts its eyes).';
  });
  function effWind(){
    var base=parseFloat(windEl.value)/10;
    if(driftEl.checked){base+=Math.sin(windPhase)*0.45;}
    return Math.max(-1.3,Math.min(1.3,base));
  }
  function concentration(x,y){
    var r=18+parseFloat(powerEl.value)*5,sum=0;
    sources.forEach(function(s){
      s.p.forEach(function(q){
        var d=Math.hypot(q.x-x,q.y-y);
        if(d<r)sum+=q.life*(1-d/r);
      });
    });
    return sum;
  }
  function nearestSource(){
    var best=null,bd=1e9;
    sources.forEach(function(s){var d=Math.hypot(s.x-dog.x,s.y-dog.y);if(d<bd){bd=d;best=s;}});
    return {s:best,d:bd};
  }
  function buildHeat(){
    var cw=W/heatCols,ch=H/heatRows;
    heat=[];
    for(var j=0;j<heatRows;j++){
      var row=[];
      for(var i=0;i<heatCols;i++){row.push(0);}
      heat.push(row);
    }
    sources.forEach(function(s){
      s.p.forEach(function(q){
        var i=Math.floor(q.x/cw),j=Math.floor(q.y/ch);
        if(i>=0&&i<heatCols&&j>=0&&j<heatRows)heat[j][i]+=q.life;
      });
    });
  }
  function step(){
    tick++;
    windPhase+=0.004;
    var wind=effWind();
    var power=parseFloat(powerEl.value);
    sources.forEach(function(s){
      var decay=s.fast?0.016:0.006;
      if(Math.random()<0.6)s.p.push({x:s.x,y:s.y,vx:wind*1.2+(Math.random()-.5)*.6,vy:(Math.random()-.5)*.6-.1,life:1});
      s.p.forEach(function(q){q.x+=q.vx;q.y+=q.vy;q.vx+=(Math.random()-.5)*.08+(wind*1.2-q.vx)*0.01;q.vy+=(Math.random()-.5)*.08;q.life-=decay;});
      s.p=s.p.filter(function(q){return q.life>0&&q.x>-20&&q.x<W+20;});
    });
    sparkles.forEach(function(sp){sp.age++;});
    sparkles=sparkles.filter(function(sp){return sp.age<60;});
    if(heatEl.checked&&tick%3===0)buildHeat();
    if(!dog.sniffing)return;
    var speed=0.9+power*0.12;
    var near=nearestSource();
    if(modeEl.value==='sight'){
      var sightR=110;
      var seen=near.s&&near.d<sightR&&!near.s.star; // daytime stars are invisible to the eyes
      if(seen){
        dog.heading=Math.atan2(near.s.y-dog.y,near.s.x-dog.x);
      }else{
        dog.heading+=(Math.random()-.5)*0.5;
      }
    }else{
      var look=14,spread=0.7;
      var lx=dog.x+Math.cos(dog.heading-spread)*look,ly=dog.y+Math.sin(dog.heading-spread)*look;
      var rx=dog.x+Math.cos(dog.heading+spread)*look,ry=dog.y+Math.sin(dog.heading+spread)*look;
      var cl=concentration(lx,ly),cr=concentration(rx,ry),cc=concentration(dog.x,dog.y);
      if(cl+cr+cc<0.02){
        dog.lost++;
        dog.cast=Math.sin(dog.lost/25)>0?1:-1;
        dog.heading+=dog.cast*0.12;
        var up=wind>=0?Math.PI:0;
        var diff=Math.atan2(Math.sin(up-dog.heading),Math.cos(up-dog.heading));
        dog.heading+=diff*0.03;
      }else{
        dog.lost=0;
        dog.heading+=(cr-cl)*0.9+(Math.random()-.5)*0.08;
      }
    }
    dog.x+=Math.cos(dog.heading)*speed;
    dog.y+=Math.sin(dog.heading)*speed;
    if(dog.x<8){dog.x=8;dog.heading=Math.PI-dog.heading;}
    if(dog.x>W-8){dog.x=W-8;dog.heading=Math.PI-dog.heading;}
    if(dog.y<8){dog.y=8;dog.heading=-dog.heading;}
    if(dog.y>H-48){dog.y=H-48;dog.heading=-dog.heading;}
    dog.trail.push({x:dog.x,y:dog.y});
    if(dog.trail.length>120)dog.trail.shift();
    sources.forEach(function(s){
      if(Math.hypot(s.x-dog.x,s.y-dog.y)<10){
        dog.sniffing=false;
        if(s.star){
          dog.stars++;
          status.textContent='Found a day star by smell alone! Good dog. Day stars: '+dog.stars+'. (Make-believe, of course.)';
          for(var k=0;k<14;k++)sparkles.push({x:s.x,y:s.y,a:Math.random()*6.28,sp:Math.random()*1.6+.4,age:0});
          beep(523);beep(784);beep(1046);
        }else{
          dog.found++;
          status.textContent='Found it! Good dog. Found so far: '+dog.found+'. (An invented scent, of course.)';
          beep(660);beep(880);
        }
        updateScore();
        sources=sources.filter(function(t){return t!==s;});
      }
    });
  }
  function drawHeat(){
    if(!heat.length)return;
    var cw=W/heatCols,ch=H/heatRows;
    for(var j=0;j<heatRows;j++){
      for(var i=0;i<heatCols;i++){
        var v=heat[j][i];
        if(v>0.05){
          var a=Math.min(0.28,v*0.07);
          ctx.fillStyle='rgba(255,140,80,'+a+')';
          ctx.fillRect(i*cw,j*ch,cw,ch);
        }
      }
    }
  }
  function drawWindArrow(w){
    var cx=W-60,cy=26,len=w*22;
    ctx.strokeStyle='#b9b6d0';ctx.lineWidth=2;
    ctx.beginPath();ctx.moveTo(cx-len,cy);ctx.lineTo(cx+len,cy);ctx.stroke();
    var dir=w>=0?1:-1;
    ctx.beginPath();
    ctx.moveTo(cx+len,cy);ctx.lineTo(cx+len-dir*6,cy-4);ctx.lineTo(cx+len-dir*6,cy+4);ctx.closePath();
    ctx.fillStyle='#b9b6d0';ctx.fill();
  }
  function draw(){
    ctx.clearRect(0,0,W,H);
    var day=dayEl.checked;
    var g=ctx.createLinearGradient(0,0,0,H);
    if(day){g.addColorStop(0,'#6fb4f0');g.addColorStop(1,'#bfe2fa');}
    else{g.addColorStop(0,'#05081a');g.addColorStop(1,'#1a2146');}
    ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
    if(day){
      ctx.fillStyle='#fff2a8';ctx.beginPath();ctx.arc(W-80,70,26,0,6.3);ctx.fill();
      ctx.fillStyle='rgba(255,242,168,0.25)';ctx.beginPath();ctx.arc(W-80,70,44,0,6.3);ctx.fill();
    }else{
      stars.forEach(function(s){
        var a=0.5+0.5*Math.sin(Date.now()/700+s.t);
        ctx.fillStyle='rgba(255,255,255,'+(0.3+0.5*a)+')';
        ctx.beginPath();ctx.arc(s.x,s.y,s.r,0,6.3);ctx.fill();
      });
    }
    ctx.fillStyle=day?'#4b6b3a':'#10162e';ctx.fillRect(0,H-40,W,40);
    if(heatEl.checked)drawHeat();
    sources.forEach(function(s){
      s.p.forEach(function(q){
        ctx.fillStyle='hsla('+s.hue+',70%,'+(day?45:70)+'%,'+(q.life*0.5)+')';
        ctx.beginPath();ctx.arc(q.x,q.y,2.2,0,6.3);ctx.fill();
      });
      if(s.star){
        var d=Math.hypot(s.x-dog.x,s.y-dog.y);
        if(d<45){
          ctx.fillStyle='rgba(255,215,60,'+(1-d/45)+')';
          ctx.beginPath();ctx.arc(s.x,s.y,4,0,6.3);ctx.fill();
        }
      }else{
        ctx.fillStyle='hsl('+s.hue+',80%,'+(day?50:75)+'%)';
        ctx.beginPath();ctx.arc(s.x,s.y,5,0,6.3);ctx.fill();
      }
    });
    sparkles.forEach(function(sp){
      var d=sp.sp*sp.age;
      ctx.fillStyle='rgba(255,215,60,'+(1-sp.age/60)+')';
      ctx.beginPath();ctx.arc(sp.x+Math.cos(sp.a)*d,sp.y+Math.sin(sp.a)*d,2,0,6.3);ctx.fill();
    });
    ctx.strokeStyle='rgba(255,200,60,0.5)';ctx.lineWidth=2;
    ctx.beginPath();
    dog.trail.forEach(function(p,i){if(i)ctx.lineTo(p.x,p.y);else ctx.moveTo(p.x,p.y);});
    ctx.stroke();
    if(dog.sniffing&&modeEl.value==='sight'){
      ctx.fillStyle='rgba(255,255,200,0.07)';
      ctx.beginPath();ctx.arc(dog.x,dog.y,110,0,6.3);ctx.fill();
    }
    ctx.fillStyle='#ffd24a';
    ctx.beginPath();ctx.arc(dog.x,dog.y,7,0,6.3);ctx.fill();
    ctx.fillStyle='#000';
    ctx.beginPath();ctx.arc(dog.x+Math.cos(dog.heading)*3,dog.y+Math.sin(dog.heading)*3-1,1.4,0,6.3);ctx.fill();
    var w=effWind();
    ctx.fillStyle=day?'#1a2146':'#b9b6d0';ctx.font='12px sans-serif';
    ctx.fillText('wind '+(Math.abs(w)<0.05?'calm':(w>0?'-> ':'<- ')+Math.abs(w).toFixed(1))+'   mode: '+modeEl.value+(day?'   (day: stars hidden)':''),10,18);
    drawWindArrow(w);
  }
  function loop(){step();draw();requestAnimationFrame(loop);}
  updateScore();
  loop();
})();
