(function(){
  // Melody flip add-on: turns the recorded melody backwards, upside-down
  // (mirror around the middle pitch), or shifts it up/down by one step.
  // It reads the melody text + keyboard, clears the recorder, then replays the
  // new notes by clicking keys while recording is on. It never touches script.js.
  var kb=document.getElementById('kb');
  var textEl=document.getElementById('melodytext');
  var recBtn=document.getElementById('rec');
  var clearBtn=document.getElementById('clearrec');
  var statusEl=document.getElementById('status');
  if(!kb||!textEl||!recBtn||!clearBtn)return;

  var NAMES=['C','C#','D','Eb','E','F','F#','G','Ab','A','Bb','B'];

  function readMelody(){
    var raw=(textEl.textContent||'').trim();
    if(!raw)return [];
    var keys=kb.querySelectorAll('.key');
    if(!keys.length)return [];
    var rootIdx=NAMES.indexOf(keys[0].textContent);
    if(rootIdx<0)return [];
    var out=[];
    raw.split(/\s+/).forEach(function(tok){
      var up=tok.indexOf('\u2191')>=0;
      var n=NAMES.indexOf(tok.replace('\u2191',''));
      if(n<0)return;
      out.push(up?12:(n-rootIdx+12)%12);
    });
    return out;
  }

  function replay(notes){
    var keys=kb.querySelectorAll('.key');
    clearBtn.click();
    recBtn.click();
    notes.slice(0,64).forEach(function(s){
      if(s>=0&&s<=12&&keys[s])keys[s].click();
    });
    recBtn.click();
  }

  function say(t){if(statusEl)statusEl.textContent=t;}

  function act(kind){
    var mel=readMelody();
    if(!mel.length){say('Record or load a melody first, then flip it.');return;}
    var out;
    if(kind==='rev'){
      out=mel.slice().reverse();
      say('Melody reversed: now it runs backwards.');
    }else if(kind==='mirror'){
      var lo=Math.min.apply(null,mel),hi=Math.max.apply(null,mel);
      out=mel.map(function(s){return lo+hi-s;});
      say('Melody turned upside-down: highs became lows (check: musicians call this inversion).');
    }else if(kind==='up'){
      if(Math.max.apply(null,mel)>=12){say('Already touching the top of the strip; cannot nudge higher.');return;}
      out=mel.map(function(s){return s+1;});
      say('Nudged the whole melody up one semitone.');
    }else{
      if(Math.min.apply(null,mel)<=0){say('Already touching the root; cannot nudge lower.');return;}
      out=mel.map(function(s){return s-1;});
      say('Nudged the whole melody down one semitone.');
    }
    replay(out);
  }

  var wrap=document.createElement('div');
  wrap.className='controls rec flipbar';
  var label=document.createElement('span');
  label.className='recinfo';
  label.textContent='Flip melody: ';
  wrap.appendChild(label);
  [['Reverse','rev'],['Upside-down','mirror'],['Nudge up','up'],['Nudge down','down']].forEach(function(p){
    var b=document.createElement('button');
    b.textContent=p[0];
    b.addEventListener('click',function(){act(p[1]);});
    wrap.appendChild(b);
  });
  textEl.parentNode.insertBefore(wrap,textEl.nextSibling);
})();
