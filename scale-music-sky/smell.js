(function(){
  // Smell mode: a small add-on. Each scale step is given an invented scent.
  // It does not touch the main script's internals; it only listens to clicks
  // on the canvas and the keyboard strip and shows a scent card.
  var SCENTS=[
    ['warm bread','a bakery door left open'],
    ['wet grass','after the rain on the lawn'],
    ['old boot','leather, dust and a faint sock'],
    ['squirrel trail','sharp, quick, up a tree'],
    ['sausage','salty and far too tempting'],
    ['pond mud','cool, green and a bit rotten'],
    ['friend dog','familiar, warm, a bit doggy'],
    ['sea breeze','salt and seaweed and gull'],
    ['campfire','smoke and sweet burnt sugar'],
    ['snow','almost nothing, clean and cold'],
    ['mailbox','paper, metal and a stranger'],
    ['jam toast','sticky, sweet and breakfast']
  ];
  var card=document.getElementById('scentcard');
  var toggle=document.getElementById('smellmode');
  var kb=document.getElementById('kb');
  var cv=document.getElementById('c');
  var scaleSel=document.getElementById('scale');
  var rootSel=document.getElementById('root');
  if(!card||!toggle||!kb||!cv)return;
  var NAMES=['C','C#','D','Eb','E','F','F#','G','Ab','A','Bb','B'];
  function show(semi){
    if(!toggle.checked){card.textContent='';return;}
    var root=parseInt(rootSel.value,10);
    var pc=(root+semi)%12;
    var s=SCENTS[pc];
    card.innerHTML='<b>'+NAMES[pc]+'</b> smells like <b>'+s[0]+'</b>: '+s[1]+'. (invented, check)';
  }
  kb.addEventListener('click',function(ev){
    var t=ev.target;
    while(t&&t!==kb&&!t.getAttribute('data-semi'))t=t.parentNode;
    if(t&&t.getAttribute&&t.getAttribute('data-semi')!==null){
      show(parseInt(t.getAttribute('data-semi'),10));
    }
  });
  cv.addEventListener('click',function(ev){
    // map click to nearest scale step by x position (approximate, matches layout)
    var r=cv.getBoundingClientRect();
    var x=(ev.clientX-r.left)*cv.width/r.width;
    var SC={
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
    var notes=SC[scaleSel.value];
    if(!notes)return;
    var n=notes.length-1,best=0,bd=1e9;
    for(var i=0;i<notes.length;i++){
      var sx=50+i*(cv.width-100)/n;
      var d=Math.abs(sx-x);
      if(d<bd){bd=d;best=i;}
    }
    show(notes[best]);
  });
  toggle.addEventListener('change',function(){
    card.textContent=toggle.checked?'Smell mode on. Tap a star or key and Heera sniffs it.':'';
  });
})();
