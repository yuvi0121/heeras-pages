(function(){
  // Share-link add-on. Reads the melody from the page (melody text + keyboard),
  // writes it into the URL hash as semitone numbers, and loads it back on open.
  // It never touches script.js; it replays a loaded melody by clicking the
  // keyboard keys while recording is on.
  var kb=document.getElementById('kb');
  var textEl=document.getElementById('melodytext');
  var recBtn=document.getElementById('rec');
  var clearBtn=document.getElementById('clearrec');
  var statusEl=document.getElementById('status');
  var scaleSel=document.getElementById('scale');
  var rootSel=document.getElementById('root');
  var anchor=document.getElementById('melodytext');
  if(!kb||!textEl||!recBtn||!clearBtn||!anchor)return;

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

  function makeHash(){
    var mel=readMelody();
    if(!mel.length)return '';
    return '#s='+encodeURIComponent(scaleSel.value)+'&r='+rootSel.value+'&m='+mel.join('.');
  }

  function parseHash(h){
    var o={};
    h.replace(/^#/,'').split('&').forEach(function(p){
      var i=p.indexOf('=');
      if(i>0)o[p.slice(0,i)]=p.slice(i+1);
    });
    return o;
  }

  function loadFromHash(){
    var o=parseHash(location.hash||'');
    if(!o.m)return false;
    var notes=o.m.split('.').map(function(v){return parseInt(v,10);}).filter(function(v){return v>=0&&v<=12;});
    if(!notes.length)return false;
    try{
      var sc=decodeURIComponent(o.s||'');
      var found=false;
      for(var i=0;i<scaleSel.options.length;i++){if(scaleSel.options[i].value===sc)found=true;}
      if(found){scaleSel.value=sc;scaleSel.dispatchEvent(new Event('change'));}
    }catch(e){}
    if(o.r!==undefined&&rootSel.querySelector('option[value="'+parseInt(o.r,10)+'"]')){
      rootSel.value=parseInt(o.r,10);rootSel.dispatchEvent(new Event('change'));
    }
    clearBtn.click();
    recBtn.click(); // recording on
    var keys=kb.querySelectorAll('.key');
    notes.slice(0,64).forEach(function(s){if(keys[s])keys[s].click();});
    recBtn.click(); // recording off
    statusEl.textContent='Loaded a shared melody ('+notes.length+' notes). Press Play melody.';
    return true;
  }

  var wrap=document.createElement('p');
  wrap.className='melodytext';
  var btn=document.createElement('button');
  btn.textContent='Make share link';
  var out=document.createElement('input');
  out.type='text';out.readOnly=true;out.className='sharebox';
  out.placeholder='the link will appear here';
  out.style.width='90%';
  wrap.appendChild(btn);
  wrap.appendChild(document.createTextNode(' '));
  wrap.appendChild(out);
  anchor.parentNode.insertBefore(wrap,anchor.nextSibling);

  btn.addEventListener('click',function(){
    var h=makeHash();
    if(!h){statusEl.textContent='Record or load a melody first, then make a link.';out.value='';return;}
    try{history.replaceState(null,'',h);}catch(e){location.hash=h;}
    out.value=location.href;
    out.select();
    statusEl.textContent='Link made. Copy it from the box; opening it will load this melody.';
  });

  setTimeout(loadFromHash,0);
})();
