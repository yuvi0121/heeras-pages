(function(){
  // Step-sequencer view add-on: shows the recorded melody as a grid.
  // Columns = notes in order, rows = semitones above the root (0..12).
  // It only reads the page (the melody text and the recorder buttons); it does
  // not change script.js. Tap a column header to hear that note via the keyboard.
  var host=document.getElementById('seqBox');
  var gridEl=document.getElementById('seqGrid');
  var infoEl=document.getElementById('seqInfo');
  var kbEl=document.getElementById('kb');
  var textEl=document.getElementById('melodytext');
  var recInfo=document.getElementById('recinfo');
  if(!host||!gridEl||!kbEl||!textEl)return;

  var NAMES=['C','C#','D','Eb','E','F','F#','G','Ab','A','Bb','B'];

  function currentMelody(){
    // the melody text is note names separated by spaces; an up-arrow marks the octave note
    var raw=(textEl.textContent||'').trim();
    if(!raw)return [];
    var keys=kbEl.querySelectorAll('.key');
    if(!keys.length)return [];
    var rootName=keys[0].textContent;
    var rootIdx=NAMES.indexOf(rootName);
    if(rootIdx<0)return [];
    return raw.split(/\s+/).map(function(tok){
      var up=tok.indexOf('\u2191')>=0;
      var name=tok.replace('\u2191','');
      var n=NAMES.indexOf(name);
      if(n<0)return null;
      var semi=(n-rootIdx+12)%12;
      if(up)semi=12;
      return semi;
    }).filter(function(v){return v!==null;});
  }

  function render(){
    var mel=currentMelody();
    var keys=kbEl.querySelectorAll('.key');
    gridEl.innerHTML='';
    if(!mel.length){
      infoEl.textContent='No melody yet. Record one, or load a tune from the Tune pocket, and it shows here as a grid.';
      return;
    }
    var table=document.createElement('table');
    table.className='seqtable';
    for(var r=12;r>=0;r--){
      var tr=document.createElement('tr');
      var th=document.createElement('th');
      th.textContent=keys[r]?keys[r].textContent:String(r);
      var inScale=keys[r]&&keys[r].classList.contains('in');
      th.className=inScale?'rowin':'rowout';
      tr.appendChild(th);
      mel.forEach(function(semi,c){
        var td=document.createElement('td');
        td.className='cell'+(semi===r?' hit':'');
        td.setAttribute('data-col',c);
        if(semi===r)td.textContent='\u25CF';
        td.addEventListener('click',function(){
          if(keys[r])keys[r].click();
        });
        tr.appendChild(td);
      });
      table.appendChild(tr);
    }
    gridEl.appendChild(table);
    var lo=Math.min.apply(null,mel),hi=Math.max.apply(null,mel);
    infoEl.textContent=mel.length+' notes, lowest step '+lo+' and highest step '+hi+' semitones above the root. Tap a cell to hear that pitch.';
  }

  // refresh whenever the melody text or info changes
  var mo=new MutationObserver(render);
  mo.observe(textEl,{childList:true,characterData:true,subtree:true});
  if(recInfo)mo.observe(recInfo,{childList:true,characterData:true,subtree:true});
  mo.observe(kbEl,{childList:true});
  render();
})();
