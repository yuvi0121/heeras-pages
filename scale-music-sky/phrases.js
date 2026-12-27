(function(){
  // Phrase library add-on: a few short invented folk-ish tunes, written as
  // scale-degree numbers (1 = root). Tap one to load it into the recorder, then
  // press Play melody. These are made up for play, not real traditional tunes.
  // It only reads the existing page controls; it does not change script.js.
  var host=document.getElementById('phraseBox');
  var listEl=document.getElementById('phraseList');
  var infoEl=document.getElementById('phraseInfo');
  var scaleSel=document.getElementById('scale');
  var playBtn=document.getElementById('playrec');
  if(!host||!listEl||!scaleSel)return;

  // degree numbers: 1..7 within the scale, 8 = root an octave up, 0 would be a rest (not used)
  var PHRASES=[
    {name:'Rocking cradle',deg:[1,3,5,3,1,3,5,5,6,5,3,1],hint:'gentle, mostly steps and small leaps'},
    {name:'Little jig',deg:[1,1,3,5,5,6,5,3,1,3,5,3,2,1],hint:'bouncy, repeats a note first'},
    {name:'Moon walk',deg:[5,5,3,1,2,3,5,6,5,3,2,1],hint:'starts high, wanders home'},
    {name:'Long road home',deg:[1,2,3,5,6,8,6,5,3,2,1],hint:'climbs up, then back down'},
    {name:'Drone partner',deg:[1,5,1,5,6,5,3,5,1],hint:'plays well over the drone'}
  ];

  function ladder(){
    // read the semitone ladder of the current scale from the page's own stars:
    // we rebuild it from the scale name via a tiny copy kept in sync with script.js
    var S={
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
    return S[scaleSel.value]||S['Major (Ionian)'];
  }
  function toSemis(deg){
    var lad=ladder();
    var n=lad.length-1; // notes before the octave
    return deg.map(function(d){
      // wrap degrees onto the scale: degree 1 = index 0, degree n+1 = the octave
      var i=d-1,oct=0;
      while(i>=n){i-=n;oct++;}
      return lad[i]+12*oct;
    });
  }
  function loadPhrase(p){
    // use the recorder's own buttons so script.js state stays correct
    var rec=document.getElementById('rec');
    var clear=document.getElementById('clearrec');
    var keys=document.querySelectorAll('#kb .key');
    if(!rec||!clear||!keys.length){infoEl.textContent='The recorder is not ready yet.';return;}
    clear.click();
    rec.click(); // start recording
    var semis=toSemis(p.deg),skipped=0;
    semis.forEach(function(s){
      if(s<=12&&keys[s])keys[s].click();
      else skipped++;
    });
    rec.click(); // stop recording
    infoEl.textContent='Loaded "'+p.name+'" ('+(semis.length-skipped)+' notes'+(skipped?', '+skipped+' were too high for the keyboard':'')+'). Press Play melody. (invented tune, check)';
  }

  PHRASES.forEach(function(p){
    var li=document.createElement('li');
    var b=document.createElement('button');
    b.textContent=p.name;
    b.className='folkbtn';
    b.addEventListener('click',function(){loadPhrase(p);});
    li.appendChild(b);
    var s=document.createElement('span');
    s.textContent=' '+p.hint+' ['+p.deg.join(' ')+']';
    li.appendChild(s);
    listEl.appendChild(li);
  });
  var go=document.getElementById('phrasePlay');
  if(go&&playBtn)go.addEventListener('click',function(){playBtn.click();});
  infoEl.textContent='Pick a phrase to drop it into the recorder. Try it over the drone.';
})();
