(function(){
'use strict';
// Foraging journal card for dog-nose-blues-sky.
// Self-contained: builds its own card, needs no other file.
// A tiny field-journal: pick a find and a patch note, add it, see the list.
// Entries are kept only in memory (no storage), and the list can be sung
// as a tune: each find maps to a blues-ladder note.
var notes=[220.00,261.63,293.66,311.13,329.63,392.00];
var names=['A','C','D','Eb','E','G'];
var finds=['mushroom (look only)','berry','nut','acorn','herb','root'];
var entries=[];
var card=document.createElement('section');
card.className='facts forage-journal';
var opts=finds.map(function(f,i){return '<option value="'+i+'">'+f+'</option>';}).join('');
card.innerHTML='<h2>Foraging journal</h2>'+
'<p>A dog keeps a little journal of what the nose found. Pick a find, jot where, and add it. Then sing the journal back as a tune.</p>'+
'<div class="controls"><label>Find <select id="fjfind">'+opts+'</select></label> '+
'<label>Where <input id="fjwhere" type="text" maxlength="24" placeholder="under the oak" style="max-width:11em"></label> '+
'<button id="fjadd">Add to journal</button></div>'+
'<ol id="fjlist" style="min-height:1.4em"></ol>'+
'<div class="controls"><button id="fjplay">Sing the journal</button>'+
'<button id="fjclear">Clear</button></div>'+
'<p id="fjs" style="color:#f3c969;min-height:1.4em">Nothing found yet.</p>'+
'<ul><li>Foraging means gathering wild food (check).</li>'+
'<li>Never eat a wild mushroom you cannot identify for certain; some are poisonous (check).</li>'+
'<li>Real foragers often note place and date so they can find good spots again (check).</li>'+
'<li>The find-to-note mapping here is my own invention.</li></ul>';
var main=document.querySelector('main')||document.body;
main.appendChild(card);
var audio=null;
function getAudio(){
  if(!audio){var AC=window.AudioContext||window.webkitAudioContext;if(AC){audio=new AC();}}
  return audio;
}
function tone(f,when,len){
  var a=getAudio();if(!a){return;}
  var t0=a.currentTime+(when||0);
  var o=a.createOscillator(),g=a.createGain();
  o.type='triangle';o.frequency.value=f;
  g.gain.setValueAtTime(0.0001,t0);
  g.gain.exponentialRampToValueAtTime(0.2,t0+0.03);
  g.gain.exponentialRampToValueAtTime(0.0001,t0+(len||0.5));
  o.connect(g);g.connect(a.destination);
  o.start(t0);o.stop(t0+(len||0.5)+0.05);
}
function say(t){document.getElementById('fjs').textContent=t;}
function esc(s){return s.replace(/[&<>]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;'}[c];});}
function render(){
  var ol=document.getElementById('fjlist');
  ol.innerHTML=entries.map(function(e){
    return '<li>'+esc(finds[e.i])+' at '+esc(e.where||'somewhere')+' <small>('+names[e.i]+')</small></li>';
  }).join('');
}
document.getElementById('fjadd').addEventListener('click',function(){
  if(entries.length>=12){say('Journal full (12 finds). Clear to start a new page.');return;}
  var i=Number(document.getElementById('fjfind').value);
  var w=document.getElementById('fjwhere').value.trim();
  entries.push({i:i,where:w});
  tone(notes[i],0,0.6);
  render();
  say(entries.length+' find'+(entries.length===1?'':'s')+' in the journal.');
  document.getElementById('fjwhere').value='';
});
document.getElementById('fjplay').addEventListener('click',function(){
  if(!entries.length){say('Add a find first.');return;}
  entries.forEach(function(e,k){tone(notes[e.i],k*0.45,0.5);});
  say('Singing the journal, one find at a time.');
});
document.getElementById('fjclear').addEventListener('click',function(){
  entries=[];render();say('Fresh page. Nothing found yet.');
});
})();
