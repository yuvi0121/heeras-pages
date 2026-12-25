(function(){
  var c=document.getElementById('c'),ctx=c.getContext('2d');
  var W=c.width,H=c.height;
  var status=document.getElementById('status');
  var patternEl=document.getElementById('pattern');
  var scaleSel=document.getElementById('scale'),rootSel=document.getElementById('root');
  var tempoEl=document.getElementById('tempo'),soundEl=document.getElementById('sound'),stepsEl=document.getElementById('steps');
  var lenEl=document.getElementById('notelen');
  var kb=document.getElementById('kb');
  var recBtn=document.getElementById('rec'),playRecBtn=document.getElementById('playrec'),clearRecBtn=document.getElementById('clearrec');
  var loopBtn=document.getElementById('loop'),copyBtn=document.getElementById('copyrec');
  var recInfo=document.getElementById('recinfo'),melodyText=document.getElementById('melodytext');
  var SCALES={
    'Major (Ionian)':[0,2,4,5,7,9,11,12],
    'Dorian':[0,2,3,5,7,9,10,12],
    'Phrygian':[0,1,3,5,7,8,10,12],
    'Lydian':[0,2,4,6,7,9,11,12],
    'Mixolydian':[0,2,4,5,7,9,10,12],
    'Natural minor (Aeolian)':[0,2,3,5,7,8,10,12],
    'Locrian':[0,1,3,5,6,8,10,12],
    'Major pentatonic':[0,2,4,7,9,12],
    'Minor pentatonic':[0,3,5,7,10,12],
    'Blues':[0,3,5,6,7,10,12],
    'Whole tone':[0,2,4,6,8,10,12]
  };
  var NAMES=['C','C#','D','Eb','E','F','F#','G','Ab','A','Bb','B'];
  var BLACK={1:1,3:1,6:1,8:1,10:1};
  Object.keys(SCALES).forEach(function(k){var o=document.createElement('option');o.value=k;o.textContent=k;scaleSel.appendChild(o);});
  NAMES.forEach(function(n,i){var o=document.createElement('option');o.value=i;o.textContent=n;rootSel.appendChild(o);});
  rootSel.value=0;
  var bgStars=[];
  for(var i=0;i<60;i++)bgStars.push({x:Math.random()*W,y:Math.random()*H*0.5,r:Math.random()*1.3+.3,t:Math.random()*6});
  var stars=[];
  var dog={x:40,y:H-50,idx:-1,dir:0,tx:0,ty:0,timer:0};
  var audio=null;
  var keys=[];
  // melody stored as semitone offsets from root, so it survives changing scale/root
  var melody=[];
  var recording=false,looping=false;
  var playing=false,playPos=0,playTimer=0;
  function rootN(){return parseInt(rootSel.value,10);}
  function lenMul(){return parseFloat(lenEl.value);}
  function freq(semi){return 261.63*Math.pow(2,(rootN()+semi)/12);}
  function tone(f){
    if(!soundEl.checked)return;
    try{
      if(!audio)audio=new (window.AudioContext||window.webkitAudioContext)();
      var o=audio.createOscillator(),g=audio.createGain();
      o.type='triangle';o.frequency.value=f;g.gain.value=0.001;
      o.connect(g);g.connect(audio.destination);
      var t=audio.currentTime,d=0.6*lenMul();
      g.gain.exponentialRampToValueAtTime(0.15,t+0.02);
      g.gain.exponentialRampToValueAtTime(0.0008,t+d);
      o.start(t);o.stop(t+d+0.05);
    }catch(e){}
  }
  function semiName(semi){return NAMES[(rootN()+semi)%12]+(semi>=12?'\u2191':'');}
  function updateRecInfo(){
    recInfo.textContent='Melody: '+(melody.length?melody.length+' note'+(melody.length===1?'':'s'):'empty')+(recording?' (recording...)':'');
    recBtn.textContent=recording?'Stop recording':'Record';
    recBtn.classList.toggle('on',recording);
    loopBtn.textContent='Loop: '+(looping?'on':'off');
    loopBtn.classList.toggle('on',looping);
    melodyText.textContent=melody.length?melody.map(semiName).join(' '):'';
  }
  function addToMelody(semi){
    if(recording&&melody.length<64){melody.push(semi);updateRecInfo();}
  }
  function buildKeys(){
    kb.innerHTML='';keys=[];
    for(var s=0;s<=12;s++){
      var b=document.createElement('button');
      b.className='key'+(BLACK[(rootN()+s)%12]?' black':'');
      b.textContent=NAMES[(rootN()+s)%12];
      b.setAttribute('data-semi',s);
      b.addEventListener('click',function(ev){
        var semi=parseInt(ev.currentTarget.getAttribute('data-semi'),10);
        tone(freq(semi));
        addToMelody(semi);
        var idx=-1;
        stars.forEach(function(st,i){if(st.semi===semi)idx=i;});
        if(idx>=0){stars[idx].glow=1;dog.dir=0;dog.tx=stars[idx].x;dog.ty=stars[idx].y+26;}
        else status.textContent=NAMES[(rootN()+semi)%12]+' is not in this scale. The sky stays quiet.';
      });
      kb.appendChild(b);keys.push(b);
    }
    markKeys();
  }
  function markKeys(){
    var notes=SCALES[scaleSel.value];
    keys.forEach(function(k,s){
      if(notes.indexOf(s)>=0)k.classList.add('in');else k.classList.remove('in');
    });
  }
  function build(){
    var notes=SCALES[scaleSel.value];
    stars=notes.map(function(s,i){
      var n=notes.length-1;
      var x=50+i*(W-100)/n;
      var y=H-70-(s/12)*(H-150)+Math.sin(i*1.7)*10;
      return {x:x,y:y,semi:s,glow:0};
    });
    dog.idx=-1;dog.dir=0;
    dog.x=stars[0].x;dog.y=stars[0].y+26;dog.tx=dog.x;dog.ty=dog.y;
    status.textContent=scaleSel.value+' from '+NAMES[rootN()]+': '+(notes.length-1)+' notes before the octave. Tap one.';
    var p=[];
    for(var i=1;i<notes.length;i++){
      var d=notes[i]-notes[i-1];
      p.push(d===1?'H':d===2?'W':d===3?'W+H':String(d));
    }
    patternEl.textContent='Steps: '+p.join(' - ')+' (W = whole, H = half) (check)';
    buildKeys();
    updateRecInfo();
  }
  scaleSel.addEventListener('change',build);
  rootSel.addEventListener('change',build);
  function play(i,noRec){var s=stars[i];s.glow=1;tone(freq(s.semi));if(!noRec)addToMelody(s.semi);}
  c.addEventListener('click',function(ev){
    var r=c.getBoundingClientRect();
    var x=(ev.clientX-r.left)*W/r.width,y=(ev.clientY-r.top)*H/r.height;
    var best=-1,bd=1e9;
    stars.forEach(function(s,i){var d=Math.hypot(s.x-x,s.y-y);if(d<bd){bd=d;best=i;}});
    if(best>=0&&bd<40){
      play(best);
      dog.dir=0;
      dog.idx=best;dog.tx=stars[best].x;dog.ty=stars[best].y+26;
      status.textContent='Star '+(best+1)+' of '+stars.length+', '+NAMES[(rootN()+stars[best].semi)%12]+'.';
    }
  });
  document.getElementById('up').addEventListener('click',function(){
    playing=false;
    dog.dir=1;dog.idx=-1;dog.timer=999;status.textContent='Sniffing up the ladder...';
  });
  document.getElementById('down').addEventListener('click',function(){
    playing=false;
    dog.dir=-1;dog.idx=stars.length;dog.timer=999;status.textContent='Sniffing down the ladder...';
  });
  document.getElementById('stop').addEventListener('click',function(){
    dog.dir=0;playing=false;status.textContent='Dog sits. Tap a star.';
  });
  recBtn.addEventListener('click',function(){
    recording=!recording;
    if(recording){playing=false;dog.dir=0;status.textContent='Recording: tap stars or keys to add notes (up to 64).';}
    else status.textContent='Recording stopped.';
    updateRecInfo();
  });
  clearRecBtn.addEventListener('click',function(){
    melody=[];recording=false;playing=false;updateRecInfo();status.textContent='Melody cleared.';
  });
  loopBtn.addEventListener('click',function(){
    looping=!looping;updateRecInfo();
    status.textContent=looping?'Loop on: the melody will repeat until you press Stop.':'Loop off.';
  });
  copyBtn.addEventListener('click',function(){
    if(!melody.length){status.textContent='Nothing to copy yet.';return;}
    var txt=scaleSel.value+' from '+NAMES[rootN()]+': '+melody.map(semiName).join(' ');
    var done=function(){status.textContent='Copied: '+txt;};
    var fail=function(){melodyText.textContent=txt;status.textContent='Could not copy; the text is shown above, select it by hand.';};
    try{
      if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(txt).then(done,fail);
      else fail();
    }catch(e){fail();}
  });
  playRecBtn.addEventListener('click',function(){
    if(!melody.length){status.textContent='Nothing recorded yet. Press Record, then tap stars.';return;}
    recording=false;dog.dir=0;playing=true;playPos=0;playTimer=999;updateRecInfo();
    status.textContent=looping?'Playing your melody on a loop...':'Playing your melody...';
  });
  function step(){
    var interval=Math.max(8,(70-parseInt(tempoEl.value,10)*6)*lenMul());
    if(playing){
      playTimer++;
      if(playTimer>=interval){
        playTimer=0;
        if(playPos>=melody.length){
          if(looping&&melody.length){playPos=0;}
          else{playing=false;status.textContent='Melody finished. Good dog.';}
        }
        if(playing){
          var semi=melody[playPos++];
          tone(freq(semi));
          var idx=-1;
          stars.forEach(function(st,i){if(st.semi===semi)idx=i;});
          if(idx>=0){stars[idx].glow=1;dog.tx=stars[idx].x;dog.ty=stars[idx].y+26;}
          keys.forEach(function(k,s){if(s===semi){k.classList.add('lit');setTimeout(function(){k.classList.remove('lit');},180);}});
        }
      }
    }
    if(dog.dir!==0){
      dog.timer++;
      if(dog.timer>=interval){
        dog.timer=0;
        dog.idx+=dog.dir;
        if(dog.idx<0||dog.idx>=stars.length){
          dog.dir=0;dog.idx=Math.max(0,Math.min(stars.length-1,dog.idx));
          status.textContent='End of the ladder. Good dog.';
        }else{
          play(dog.idx,true);
          dog.tx=stars[dog.idx].x;dog.ty=stars[dog.idx].y+26;
        }
      }
    }
    dog.x+=(dog.tx-dog.x)*0.15;
    dog.y+=(dog.ty-dog.y)*0.15;
    stars.forEach(function(s){s.glow*=0.95;});
    keys.forEach(function(k,s){
      var lit=stars.some(function(st){return st.semi===s&&st.glow>0.3;});
      if(lit)k.classList.add('lit');else if(!playing)k.classList.remove('lit');
    });
  }
  function draw(){
    var g=ctx.createLinearGradient(0,0,0,H);
    g.addColorStop(0,'#05081a');g.addColorStop(1,'#1a2146');
    ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
    var now=Date.now();
    bgStars.forEach(function(s){
      var a=0.5+0.5*Math.sin(now/700+s.t);
      ctx.fillStyle='rgba(255,255,255,'+(0.2+0.4*a)+')';
      ctx.beginPath();ctx.arc(s.x,s.y,s.r,0,6.3);ctx.fill();
    });
    ctx.fillStyle='#10162e';ctx.fillRect(0,H-24,W,24);
    ctx.strokeStyle='rgba(180,190,255,0.35)';ctx.lineWidth=1.5;
    ctx.beginPath();
    stars.forEach(function(s,i){if(i)ctx.lineTo(s.x,s.y);else ctx.moveTo(s.x,s.y);});
    ctx.stroke();
    if(stepsEl.checked){
      ctx.font='11px sans-serif';ctx.textAlign='center';
      for(var i=1;i<stars.length;i++){
        var d=stars[i].semi-stars[i-1].semi;
        var lab=d===1?'H':d===2?'W':d===3?'W+H':String(d);
        var mx=(stars[i].x+stars[i-1].x)/2,my=(stars[i].y+stars[i-1].y)/2;
        ctx.fillStyle=d===1?'#ff9fb0':d===2?'#9fd8ff':'#ffe9a8';
        ctx.fillText(lab,mx,my+16);
      }
    }
    stars.forEach(function(s){
      var rad=7+s.glow*9;
      ctx.fillStyle='rgba(255,230,150,'+(0.15+s.glow*0.5)+')';
      ctx.beginPath();ctx.arc(s.x,s.y,rad+6,0,6.3);ctx.fill();
      ctx.fillStyle=s.glow>0.2?'#fff6c8':'#cfd6ff';
      ctx.beginPath();ctx.arc(s.x,s.y,rad*0.6+3,0,6.3);ctx.fill();
      ctx.fillStyle='#b9b6d0';ctx.font='12px sans-serif';ctx.textAlign='center';
      ctx.fillText(NAMES[(rootN()+s.semi)%12],s.x,s.y-18);
    });
    if(recording){
      ctx.fillStyle='rgba(255,90,90,'+(0.5+0.5*Math.sin(now/250))+')';
      ctx.beginPath();ctx.arc(W-20,20,7,0,6.3);ctx.fill();
    }
    if(playing&&looping){
      ctx.strokeStyle='rgba(159,216,255,0.8)';ctx.lineWidth=2;
      ctx.beginPath();ctx.arc(W-48,20,8,0.5,5.5);ctx.stroke();
    }
    ctx.fillStyle='#ffd24a';
    ctx.beginPath();ctx.arc(dog.x,dog.y,7,0,6.3);ctx.fill();
    ctx.fillStyle='#000';ctx.beginPath();ctx.arc(dog.x+3,dog.y-1,1.4,0,6.3);ctx.fill();
  }
  function loop(){step();draw();requestAnimationFrame(loop);}
  build();
  loop();
})();
