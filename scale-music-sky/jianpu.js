(function(){
  // Jianpu add-on: shows the recorded melody (or the current scale) as numbered
  // notation, where 1 = the root note. Dots above a number mean higher octave,
  // dots below mean lower octave. Invented for play; facts are tagged (check).
  // It only listens to the existing page; it does not change script.js.
  var scaleSel=document.getElementById('scale');
  var rootSel=document.getElementById('root');
  var melodyText=document.getElementById('melodytext');
  var host=document.getElementById('jianpu');
  var toggle=document.getElementById('jpmode');
  var kb=document.getElementById('kb');
  var cv=document.getElementById('c');
  if(!host||!scaleSel)return;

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
  // Map a semitone distance above the root to a jianpu degree number (1-7)
  // and an accidental: flat means the note is one semitone below a major-scale degree.
  // Major-scale semitones: 1=0 2=2 3=4 4=5 5=7 6=9 7=11
  var MAJ=[0,2,4,5,7,9,11];
  function degreeOf(semi){
    var oct=Math.floor(semi/12);
    var r=semi-oct*12;
    var i=MAJ.indexOf(r);
    if(i>=0)return {n:i+1,acc:'',oct:oct};
    // black-key semitone: write as a flattened next degree (a common jianpu habit, check)
    for(var k=0;k<MAJ.length;k++){
      if(MAJ[k]===r+1)return {n:k+1,acc:'b',oct:oct};
    }
    return {n:1,acc:'',oct:oct};
  }
  function cell(semi,lit){
    var d=degreeOf(semi);
    var dots='';
    var o=Math.max(0,d.oct);
    for(var i=0;i<o;i++)dots+='\u00b7';
    var el=document.createElement('span');
    el.className='jp'+(lit?' on':'');
    el.innerHTML='<span class="jpup">'+(dots||'&nbsp;')+'</span>'+
      '<span class="jpn">'+(d.acc?'<i>\u266d</i>':'')+d.n+'</span>';
    return el;
  }
  function parseMelodyNames(){
    // melodytext holds note names like 'C D Eb G\u2191'; turn back into semitones from root.
    var NAMES=['C','C#','D','Eb','E','F','F#','G','Ab','A','Bb','B'];
    var root=parseInt(rootSel.value,10);
    var txt=(melodyText.textContent||'').trim();
    if(!txt)return [];
    return txt.split(/\s+/).map(function(tok){
      var up=tok.indexOf('\u2191')>=0;
      var nm=tok.replace('\u2191','');
      var pc=NAMES.indexOf(nm);
      if(pc<0)return 0;
      var semi=((pc-root)%12+12)%12;
      if(up&&semi===0)semi=12;
      return semi;
    });
  }
  function render(){
    host.innerHTML='';
    var useMelody=toggle&&toggle.checked;
    var seq=useMelody?parseMelodyNames():SCALES[scaleSel.value];
    var title=document.createElement('div');
    title.className='jptitle';
    title.textContent=useMelody?
      (seq.length?'Your melody in jianpu (1 = root):':'No melody yet. Record one, then tick this again.'):
      scaleSel.value+' in jianpu (1 = root):';
    host.appendChild(title);
    var row=document.createElement('div');row.className='jprow';
    (seq||[]).forEach(function(s){row.appendChild(cell(s,false));});
    host.appendChild(row);
    var note=document.createElement('div');
    note.className='jpnote';
    note.textContent='A number is a scale degree; a dot above means the next octave up; a flat sign means one semitone lower (check). This is a simplified sketch, not a proper transcription.';
    host.appendChild(note);
  }
  function flash(semi){
    var cells=host.querySelectorAll('.jp');
    // light the cell whose degree matches the clicked semitone, scale view only
    if(toggle&&toggle.checked)return;
    var notes=SCALES[scaleSel.value];
    for(var i=0;i<cells.length;i++){
      cells[i].classList.toggle('on',notes[i]===semi);
    }
  }
  if(toggle)toggle.addEventListener('change',render);
  scaleSel.addEventListener('change',render);
  rootSel.addEventListener('change',render);
  // re-render when the melody text changes (record/clear)
  try{
    new MutationObserver(function(){if(toggle&&toggle.checked)render();})
      .observe(melodyText,{childList:true,characterData:true,subtree:true});
  }catch(e){}
  if(kb)kb.addEventListener('click',function(ev){
    var t=ev.target;
    while(t&&t!==kb&&!t.getAttribute('data-semi'))t=t.parentNode;
    if(t&&t.getAttribute&&t.getAttribute('data-semi')!==null)flash(parseInt(t.getAttribute('data-semi'),10));
  });
  render();
})();
