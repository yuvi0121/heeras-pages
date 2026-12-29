(function(){
  var c=document.getElementById('bench'),ctx=c.getContext('2d');
  var W=c.width,H=c.height;
  var say=document.getElementById('say');
  var snd=document.getElementById('snd');
  var audio=null;
  var MAXP=14;
  var TUBES=[
    {name:'Tube A',scale:[0,2,4,7,9,12,14],label:'major pentatonic with high octave (made up)'},
    {name:'Tube B',scale:[0,2,3,5,7,8,10,12],label:'natural minor (made up)'},
    {name:'Tube C',scale:[0,2,4,6,8,10,12],label:'whole tone (made up)'}
  ];
  var tubes=[];
  for(var i=0;i<TUBES.length;i++){
    tubes.push({k:TUBES[i],x:150+i*210,y:H-50,w:70,h:200,ph:7,show:7,glow:0,drops:[]});
  }
  var sel=0;
  // undo history: each entry is an array of ph values and the selected tube
  var history=[];
  function snapshot(){
    history.push({ph:tubes.map(function(t){return t.ph;}),sel:sel});
    if(history.length>30)history.shift();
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
      o.type='sine';o.frequency.value=220*Math.pow(2,semi/12);
      g.gain.value=0.001;o.connect(g);g.connect(a.destination);
      var t=a.currentTime;
      g.gain.setValueAtTime(0.001,t);
      g.gain.exponentialRampToValueAtTime(vol,t+0.02);
      g.gain.exponentialRampToValueAtTime(0.0008,t+dur);
      o.start(t);o.stop(t+dur+0.05);
    }catch(e){}
  }
  function noteFor(t){
    var s=t.k.scale;
    var idx=Math.round(t.ph/MAXP*(s.length-1));
    if(idx<0)idx=0;if(idx>s.length-1)idx=s.length-1;
    return {idx:idx,semi:s[idx]};
  }
  function colorFor(p){
    var f=p/MAXP;
    var r,g,b;
    if(f<0.5){
      var u=f/0.5;
      r=Math.round(220+(140-220)*u);
      g=Math.round(60+(70-60)*u);
      b=Math.round(80+(190-80)*u);
    }else{
      var v=(f-0.5)/0.5;
      r=Math.round(140+(70-140)*v);
      g=Math.round(70+(210-70)*v);
      b=Math.round(190+(130-190)*v);
    }
    return 'rgb('+r+','+g+','+b+')';
  }
  function phName(p){
    if(p<3)return 'quite acidic';
    if(p<6)return 'a little acidic';
    if(p<=8)return 'about neutral';
    if(p<11)return 'a little alkaline';
    return 'quite alkaline';
  }
  function report(t,prefix){
    var n=noteFor(t);
    say.textContent=prefix+t.k.name+' sits at '+t.ph+' of '+MAXP+' ('+phName(t.ph)+'), plays step '+(n.idx+1)+' of '+t.k.scale.length+'. Scale: '+t.k.label+'.';
  }
  function drip(dir){
    var t=tubes[sel];
    var np=t.ph+dir;
    if(np<0)np=0;if(np>MAXP)np=MAXP;
    var moved=(np!==t.ph);
    if(moved)snapshot();
    t.ph=np;
    t.glow=1;
    t.drops.push({x:t.x,y:t.y-t.h-30,dir:dir});
    var n=noteFor(t);
    tone(n.semi,0.7,0.18);
    if(!moved){
      say.textContent=t.k.name+' cannot go further '+(dir<0?'acid':'alkaline')+'. Try the other drop.';
    }else{
      report(t,'');
    }
  }
  document.getElementById('acid').addEventListener('click',function(){drip(-1);});
  document.getElementById('base').addEventListener('click',function(){drip(1);});
  document.getElementById('mix').addEventListener('click',function(){
    snapshot();
    tubes.forEach(function(t){t.ph=7;t.glow=1;});
    tone(0,0.5,0.15);tone(7,0.5,0.1);
    say.textContent='All three tubes rinsed back to neutral (about 7).';
  });
  // Pour: chosen tube pours into the next tube; both end at the average.
  function pour(){
    snapshot();
    var a=tubes[sel];
    var b=tubes[(sel+1)%tubes.length];
    var avg=Math.round((a.ph+b.ph)/2);
    var before=a.ph+' and '+b.ph;
    a.ph=avg;b.ph=avg;
    a.glow=1;b.glow=1;
    a.drops.push({x:a.x,y:a.y-a.h-30,dir:1});
    b.drops.push({x:b.x,y:b.y-b.h-30,dir:1});
    tone(noteFor(a).semi,0.6,0.15);
    setTimeout(function(){tone(noteFor(b).semi,0.6,0.12);},160);
    say.textContent=a.k.name+' poured into '+b.k.name+': '+before+' now both at '+avg+' ('+phName(avg)+'). Notes follow each tube\'s own scale.';
  }
  function undo(){
    var h=history.pop();
    if(!h){say.textContent='Nothing to undo yet.';return;}
    for(var i=0;i<tubes.length;i++){tubes[i].ph=h.ph[i];tubes[i].glow=1;}
    sel=h.sel;
    tone(noteFor(tubes[sel]).semi,0.5,0.14);
    report(tubes[sel],'Undone. ');
  }
  function ensureButton(id,text,after){
    var b=document.getElementById(id);
    if(!b){
      b=document.createElement('button');
      b.id=id;b.textContent=text;
      var ref=document.getElementById(after);
      if(ref&&ref.parentNode){ref.parentNode.insertBefore(b,ref.nextSibling);}
      else{document.body.appendChild(b);}
    }
    return b;
  }
  var pourBtn=ensureButton('pour','Pour into next tube','mix');
  pourBtn.addEventListener('click',pour);
  var undoBtn=ensureButton('undo','Undo','pour');
  undoBtn.addEventListener('click',undo);
  function chooseTube(i){
    sel=i;
    report(tubes[sel],'Chosen: ');
  }
  c.addEventListener('click',function(ev){
    var r=c.getBoundingClientRect();
    var x=(ev.clientX-r.left)*W/r.width,y=(ev.clientY-r.top)*H/r.height;
    for(var i=0;i<tubes.length;i++){
      var t=tubes[i];
      if(x>t.x-t.w/2-10&&x<t.x+t.w/2+10&&y>t.y-t.h-20&&y<t.y+10){
        if(sel===i){
          var n=noteFor(t);tone(n.semi,0.7,0.18);t.glow=1;
          report(t,'Heard: ');
        }else{
          chooseTube(i);
        }
        return;
      }
    }
  });
  // keyboard shortcuts: 1/2/3 choose, up = alkali, down = acid, p = pour, r = rinse, u = undo
  document.addEventListener('keydown',function(ev){
    if(ev.ctrlKey||ev.metaKey||ev.altKey)return;
    var k=ev.key;
    if(k==='1'||k==='2'||k==='3'){chooseTube(parseInt(k,10)-1);ev.preventDefault();}
    else if(k==='ArrowUp'){drip(1);ev.preventDefault();}
    else if(k==='ArrowDown'){drip(-1);ev.preventDefault();}
    else if(k==='p'||k==='P'){pour();}
    else if(k==='u'||k==='U'){undo();}
    else if(k==='r'||k==='R'){document.getElementById('mix').click();}
  });
  function drawTube(t,i){
    t.show+=(t.ph-t.show)*0.08;
    var level=t.h*0.72;
    var left=t.x-t.w/2;
    ctx.fillStyle='rgba(255,255,255,0.06)';
    ctx.fillRect(left,t.y-t.h,t.w,t.h);
    ctx.fillStyle=colorFor(t.show);
    ctx.globalAlpha=0.85;
    ctx.fillRect(left+3,t.y-level,t.w-6,level-3);
    ctx.globalAlpha=1;
    ctx.beginPath();ctx.arc(t.x,t.y-3,t.w/2-3,0,Math.PI);ctx.fill();
    ctx.strokeStyle=(i===sel)?'#ffd24a':'#cfe0f5';
    ctx.lineWidth=(i===sel)?4:2;
    ctx.strokeRect(left,t.y-t.h,t.w,t.h);
    if(t.glow>0.05){
      ctx.fillStyle='rgba(255,255,255,'+(t.glow*0.18)+')';
      ctx.beginPath();ctx.arc(t.x,t.y-t.h/2,t.w*1.2,0,6.3);ctx.fill();
    }
    ctx.fillStyle='#e4ecf6';ctx.font='13px sans-serif';ctx.textAlign='center';
    ctx.fillText(t.k.name,t.x,t.y+26);
    ctx.font='11px sans-serif';ctx.fillStyle='#9fb2cc';
    ctx.fillText(Math.round(t.ph)+' / '+MAXP,t.x,t.y+42);
    t.drops=t.drops.filter(function(d){return d.y<t.y-level;});
    t.drops.forEach(function(d){
      d.y+=5;
      ctx.fillStyle=d.dir<0?'#ff6a80':'#6ab4ff';
      ctx.beginPath();ctx.arc(d.x,d.y,5,0,6.3);ctx.fill();
    });
  }
  function drawScaleBar(){
    var x0=60,x1=W-60,y=24;
    for(var i=0;i<=x1-x0;i++){
      ctx.fillStyle=colorFor(i/(x1-x0)*MAXP);
      ctx.fillRect(x0+i,y,1,10);
    }
    ctx.fillStyle='#e4ecf6';ctx.font='11px sans-serif';ctx.textAlign='left';
    ctx.fillText('acid',x0,y-4);
    ctx.textAlign='right';ctx.fillText('alkali',x1,y-4);
    ctx.textAlign='center';ctx.fillText('neutral',(x0+x1)/2,y+24);
  }
  function frame(){
    ctx.fillStyle='#1a2233';ctx.fillRect(0,0,W,H);
    drawScaleBar();
    ctx.fillStyle='#2e3a52';ctx.fillRect(0,H-50,W,50);
    ctx.fillStyle='#46567a';ctx.fillRect(0,H-52,W,4);
    tubes.forEach(function(t,i){t.glow*=0.92;drawTube(t,i);});
    requestAnimationFrame(frame);
  }
  report(tubes[sel],'Ready: ');
  frame();
})();
