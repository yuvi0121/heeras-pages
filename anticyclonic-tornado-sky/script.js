(function(){
  var c=document.getElementById('c'),ctx=c.getContext('2d');
  var W=c.width,H=c.height;
  var status=document.getElementById('status'),label=document.getElementById('label');
  var flipBtn=document.getElementById('flip'),hemiBtn=document.getElementById('hemi');
  var companionBtn=document.getElementById('companion'),landBtn=document.getElementById('landspout');
  var windEl=document.getElementById('wind'),widthEl=document.getElementById('width');
  var soundEl=document.getElementById('sound'),arrowsEl=document.getElementById('arrows');
  var tallyText=document.getElementById('tallytext');
  var barCyc=document.getElementById('barcyc'),barAnti=document.getElementById('baranti');
  var north=true;
  var anti=true; // true = clockwise seen from above
  var companion=false;
  var landspout=false;
  var sparks=[];
  var bg=[];
  for(var i=0;i<60;i++)bg.push({x:Math.random()*W,y:Math.random()*H*0.5,r:Math.random()*1.3+.3,t:Math.random()*6});
  var audio=null;
  var angle=0,angle2=0;
  var dogA=0;
  var tally={cyc:0,anti:0};
  var baseY=H-40;
  var topYMain=60;
  function topY(){return landspout?200:topYMain;}
  // funnel descriptor: x, spin sign (1=clockwise on screen), scale
  function funnels(){
    var s=anti?1:-1;
    if(!companion)return [{x:W/2,s:s,k:1,ang:angle}];
    // main funnel plus a smaller companion spinning the opposite way
    return [{x:W/2-110,s:-s,k:1,ang:angle},{x:W/2+130,s:s,k:0.55,ang:angle2}];
  }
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
  function usual(){return north?'counter-clockwise':'clockwise';}
  function dirText(){return anti?'clockwise':'counter-clockwise';}
  function updateLabel(){
    var isAnti=(north&&anti)||(!north&&!anti);
    flipBtn.textContent='Spin: '+(anti?'anticyclonic (clockwise)':'cyclonic (counter-clockwise)');
    hemiBtn.textContent='Hemisphere: '+(north?'north':'south');
    companionBtn.textContent='Companion: '+(companion?'on':'off');
    landBtn.textContent='Landspout: '+(landspout?'on':'off');
    var kind=isAnti?'anticyclonic (the rarer kind)':'cyclonic (the usual kind)';
    var txt='Seen from above the main funnel turns '+dirText()+'. In the '+(north?'north':'south')+' that makes it '+kind+' (check).';
    if(companion)txt+=' The little companion turns the opposite way, like a pair spinning against each other (check).';
    if(landspout)txt+=' With landspout on, there is no big wall cloud above: it spins up from the ground from a weak cell (check).';
    label.textContent=txt;
  }
  function funnelW(y,k){
    var tp=topY();
    var t=(y-tp)/(baseY-tp);
    var base=(8+parseInt(widthEl.value,10)*5)*k;
    return base*(1-t)+4*k*t+(1-t)*30*k;
  }
  function addSpark(x,y){
    if(sparks.length>200)sparks.shift();
    sparks.push({x:x,y:y,vx:0,vy:0,life:1});
  }
  c.addEventListener('click',function(ev){
    var r=c.getBoundingClientRect();
    var x=(ev.clientX-r.left)*W/r.width,y=(ev.clientY-r.top)*H/r.height;
    for(var k=0;k<4;k++)addSpark(x+Math.random()*10-5,y+Math.random()*10-5);
    tone(220+Math.random()*200,0.3);
    status.textContent='Sparks dropped. Watch them swirl.';
  });
  flipBtn.addEventListener('click',function(){
    anti=!anti;updateLabel();tone(anti?330:262,0.4);
    status.textContent='The main funnel now turns '+dirText()+'.';
  });
  hemiBtn.addEventListener('click',function(){
    north=!north;updateLabel();tone(196,0.4);
    status.textContent='Switched to the '+(north?'north':'south')+'. Usually things turn '+usual()+' here (check).';
  });
  companionBtn.addEventListener('click',function(){
    companion=!companion;updateLabel();tone(companion?392:247,0.4);
    status.textContent=companion?'A small companion funnel appears, spinning the other way.':'Back to a single funnel.';
  });
  landBtn.addEventListener('click',function(){
    landspout=!landspout;updateLabel();tone(landspout?277:233,0.4);
    status.textContent=landspout?'Landspout mode: a short funnel with no big cloud above.':'Back to a tall funnel under a storm cloud.';
  });
  document.getElementById('spark').addEventListener('click',function(){
    for(var k=0;k<30;k++)addSpark(Math.random()*W,60+Math.random()*(H-120));
    status.textContent='A handful of sparks drift in.';
  });
  document.getElementById('clear').addEventListener('click',function(){sparks=[];status.textContent='Sky cleared.';});
  function drawTally(){
    var tot=tally.cyc+tally.anti;
    if(!tot){tallyText.textContent='No funnels drawn yet.';barCyc.style.height='2px';barAnti.style.height='2px';return;}
    tallyText.textContent='Drawn '+tot+': '+tally.cyc+' cyclonic, '+tally.anti+' anticyclonic ('+Math.round(100*tally.anti/tot)+'% anticyclonic) (invented, check).';
    barCyc.style.height=(80*tally.cyc/tot+2)+'px';
    barAnti.style.height=(80*tally.anti/tot+2)+'px';
  }
  function draw1(){
    if(Math.random()<0.05)tally.anti++;else tally.cyc++;
  }
  document.getElementById('draw1').addEventListener('click',function(){draw1();drawTally();tone(300,0.2);});
  document.getElementById('draw20').addEventListener('click',function(){for(var i=0;i<20;i++)draw1();drawTally();tone(400,0.3);});
  document.getElementById('resettally').addEventListener('click',function(){tally={cyc:0,anti:0};drawTally();});
  function step(){
    var w=parseInt(windEl.value,10);
    var s=anti?1:-1;
    angle+=s*0.02*w;
    angle2+=-s*0.03*w;
    dogA+=-s*0.01*(2+w*0.3);
    var fs=funnels();
    var tp=topY();
    var midY=tp+(baseY-tp)/2;
    sparks.forEach(function(p){
      var ax=0,ay=0;
      fs.forEach(function(f){
        var dx=p.x-f.x,dy=p.y-midY;
        var dist=Math.max(18,Math.hypot(dx,dy));
        var rx=dx/dist,ry=dy/dist;
        // tangential (spin) force, strongest in a ring around the funnel, falls off with distance
        var swirl=f.k*(0.05+w*0.012)*f.s*Math.exp(-dist/180)*Math.min(1,dist/40);
        ax+=-ry*swirl;ay+=rx*swirl;
        // inflow toward funnel plus updraft near the core
        var inflow=f.k*0.004*w*Math.exp(-dist/220);
        ax+=-rx*inflow;ay+=-ry*inflow;
        if(dist<60*f.k+20)ay-=f.k*0.02*w*(1-dist/(60*f.k+20));
      });
      // gentle gravity and a light crosswind
      ay+=0.004;ax+=0.002*(w-5)*0.1;
      p.vx=(p.vx+ax)*0.97;p.vy=(p.vy+ay)*0.97;
      p.x+=p.vx;p.y+=p.vy;
      p.life-=0.0012;
      if(p.y>baseY){p.y=baseY;p.vy*=-0.3;p.vx*=0.9;}
    });
    sparks=sparks.filter(function(p){return p.life>0&&p.x>-20&&p.x<W+20&&p.y>-20&&p.y<H+20;});
  }
  function drawFunnel(f){
    var tp=topY();
    var bands=26;
    for(var i=0;i<bands;i++){
      var y=tp+i*(baseY-tp)/bands;
      var w=funnelW(y,f.k);
      var ph=f.ang+i*0.35*f.s;
      var off=Math.sin(ph)*w*0.9;
      ctx.fillStyle='rgba('+(150+i*3)+','+(160+i*2)+',210,'+(0.35+0.4*(1-i/bands))+')';
      ctx.beginPath();ctx.ellipse(f.x+off*0.15+Math.sin(f.ang*0.5+i*0.2)*4,y,w,5*f.k+1,0,0,6.3);ctx.fill();
      var sx=f.x+Math.cos(ph)*w*0.9,sy=y+Math.sin(ph)*3;
      ctx.fillStyle='rgba(255,240,200,0.8)';
      ctx.beginPath();ctx.arc(sx,sy,1.8,0,6.3);ctx.fill();
    }
  }
  function drawArrow(ax,ay,ar,clockwise,text){
    ctx.strokeStyle='rgba(159,216,255,0.85)';ctx.lineWidth=2;
    ctx.beginPath();
    if(clockwise)ctx.arc(ax,ay,ar,-1.2,3.9,false);else ctx.arc(ax,ay,ar,-1.2,3.9,true);
    ctx.stroke();
    var endAng=clockwise?3.9:-1.2;
    var ex=ax+Math.cos(endAng)*ar,ey=ay+Math.sin(endAng)*ar;
    var tdir=clockwise?endAng+Math.PI/2:endAng-Math.PI/2;
    ctx.fillStyle='rgba(159,216,255,0.9)';
    ctx.beginPath();
    ctx.moveTo(ex+Math.cos(tdir)*9,ey+Math.sin(tdir)*9);
    ctx.lineTo(ex+Math.cos(tdir+2.5)*8,ey+Math.sin(tdir+2.5)*8);
    ctx.lineTo(ex+Math.cos(tdir-2.5)*8,ey+Math.sin(tdir-2.5)*8);
    ctx.closePath();ctx.fill();
    ctx.fillStyle='#9fd8ff';ctx.font='11px sans-serif';ctx.textAlign='center';
    ctx.fillText(text,ax,ay+ar+18);
  }
  function draw(){
    var g=ctx.createLinearGradient(0,0,0,H);
    g.addColorStop(0,'#05081a');g.addColorStop(1,'#1c2147');
    ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
    var now=Date.now();
    bg.forEach(function(s){
      var a=0.5+0.5*Math.sin(now/700+s.t);
      ctx.fillStyle='rgba(255,255,255,'+(0.2+0.4*a)+')';
      ctx.beginPath();ctx.arc(s.x,s.y,s.r,0,6.3);ctx.fill();
    });
    var tp=topY();
    if(!landspout){
      ctx.fillStyle='#222a55';
      ctx.beginPath();ctx.ellipse(W/2,tp-10,230,36,0,0,6.3);ctx.fill();
      ctx.fillStyle='#2c3568';
      ctx.beginPath();ctx.ellipse(W/2-60,tp-22,120,26,0,0,6.3);ctx.fill();
      ctx.beginPath();ctx.ellipse(W/2+80,tp-18,110,24,0,0,6.3);ctx.fill();
    }else{
      // a thin weak cloud far above, not connected to the funnel
      ctx.fillStyle='rgba(44,53,104,0.55)';
      ctx.beginPath();ctx.ellipse(W/2+20,50,140,14,0,0,6.3);ctx.fill();
    }
    ctx.fillStyle='#10162e';ctx.fillRect(0,baseY,W,H-baseY);
    funnels().forEach(drawFunnel);
    if(arrowsEl.checked){
      var fs=funnels();
      var mainClock=fs[0].s>0;
      drawArrow(70,70,36,mainClock,(mainClock?'clockwise':'counter-clockwise')+' (main)');
      if(companion){
        var cc=fs[1].s>0;
        drawArrow(70,160,26,cc,(cc?'clockwise':'counter-clockwise')+' (companion)');
      }
      ctx.fillStyle='#9fd8ff';ctx.font='11px sans-serif';ctx.textAlign='center';
      ctx.fillText('(seen from above)',70,companion?218:108);
    }
    sparks.forEach(function(p){
      ctx.fillStyle='rgba(255,220,130,'+Math.max(0,p.life)+')';
      ctx.beginPath();ctx.arc(p.x,p.y,2,0,6.3);ctx.fill();
    });
    var dx=W/2+Math.cos(dogA)*270,dy=baseY-8+Math.sin(dogA)*6;
    ctx.fillStyle='#ffd24a';
    ctx.beginPath();ctx.arc(dx,dy,7,0,6.3);ctx.fill();
    ctx.fillStyle='#000';ctx.beginPath();ctx.arc(dx+(Math.cos(dogA)>0?-3:3),dy-1,1.4,0,6.3);ctx.fill();
    ctx.fillStyle='#b9b6d0';ctx.font='11px sans-serif';ctx.textAlign='center';
    ctx.fillText('Heera, safe distance',dx,dy-14);
  }
  function loop(){step();draw();requestAnimationFrame(loop);}
  updateLabel();drawTally();
  loop();
})();
