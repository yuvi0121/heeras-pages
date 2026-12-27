(function(){
  // Folk drone add-on: a held note (root, or root+fifth) that hums under whatever
  // you play, like a bagpipe, hurdy-gurdy or fiddle's open string. Invented for play.
  // It only reads the existing page controls; it does not change script.js.
  var rootSel=document.getElementById('root');
  var scaleSel=document.getElementById('scale');
  var host=document.getElementById('droneBox');
  if(!host||!rootSel)return;

  var NAMES=['C','C#','D','Eb','E','F','F#','G','Ab','A','Bb','B'];
  var audio=null,nodes=[],on=false;
  var btn=document.getElementById('droneBtn');
  var kindSel=document.getElementById('droneKind');
  var volEl=document.getElementById('droneVol');
  var info=document.getElementById('droneInfo');
  var FOLK=[
    ['Dorian','a mode that folk fiddlers are often said to like (check)'],
    ['Mixolydian','often said to turn up in jigs and reels (check)'],
    ['Natural minor (Aeolian)','a sad, rolling sound often found in old ballads (check)'],
    ['Major pentatonic','five notes, often said to fit old songs from many places (check)'],
    ['Minor pentatonic','five notes again, a bit darker (check)']
  ];

  function rootFreq(octaveDown){
    // root note one or two octaves below middle-ish C
    var r=parseInt(rootSel.value,10);
    return 130.81*Math.pow(2,r/12)/(octaveDown?2:1);
  }
  function stop(){
    var t=audio?audio.currentTime:0;
    nodes.forEach(function(n){
      try{n.g.gain.cancelScheduledValues(t);n.g.gain.setTargetAtTime(0.0001,t,0.15);n.o.stop(t+0.6);}catch(e){}
    });
    nodes=[];
  }
  function addVoice(f,vol,type){
    var o=audio.createOscillator(),g=audio.createGain();
    o.type=type;o.frequency.value=f;g.gain.value=0.0001;
    o.connect(g);g.connect(audio.destination);
    o.start();
    g.gain.setTargetAtTime(vol,audio.currentTime,0.3);
    nodes.push({o:o,g:g,base:vol});
  }
  function start(){
    try{
      if(!audio)audio=new (window.AudioContext||window.webkitAudioContext)();
      if(audio.state==='suspended')audio.resume();
      stop();
      var v=parseFloat(volEl.value);
      var f=rootFreq(true);
      var kind=kindSel.value;
      addVoice(f,0.10*v,'sawtooth');
      addVoice(f*1.003,0.06*v,'sawtooth'); // tiny detune = a gentle beating shimmer
      if(kind==='fifth')addVoice(f*1.5,0.07*v,'triangle');
      if(kind==='octave')addVoice(f*2,0.06*v,'triangle');
    }catch(e){}
  }
  function refresh(){
    var nm=NAMES[parseInt(rootSel.value,10)];
    btn.textContent=on?'Drone: on':'Drone: off';
    btn.classList.toggle('on',on);
    info.textContent=on?('Humming '+nm+(kindSel.value==='fifth'?' and its fifth':kindSel.value==='octave'?' and its octave':'')+'. Tap stars above it.'):'A drone is one long held note under the tune.';
  }
  function setOn(v){on=v;if(on)start();else stop();refresh();}
  btn.addEventListener('click',function(){setOn(!on);});
  kindSel.addEventListener('change',function(){if(on)start();refresh();});
  volEl.addEventListener('input',function(){
    var v=parseFloat(volEl.value);
    nodes.forEach(function(n){try{n.g.gain.setTargetAtTime(n.base/Math.max(0.01,1)*v/ Math.max(0.01,(n.last||v)),audio.currentTime,0.05);n.last=v;}catch(e){}});
    if(on)start();
  });
  rootSel.addEventListener('change',function(){if(on)start();refresh();});

  // folk-scale picker: jumps the main scale list to a folk-friendly choice
  var fk=document.getElementById('folkList');
  if(fk){
    FOLK.forEach(function(f){
      var li=document.createElement('li');
      var b=document.createElement('button');
      b.textContent=f[0];
      b.className='folkbtn';
      b.addEventListener('click',function(){
        scaleSel.value=f[0];
        var ev=document.createEvent('Event');ev.initEvent('change',true,true);
        scaleSel.dispatchEvent(ev);
      });
      li.appendChild(b);
      var s=document.createElement('span');
      s.textContent=' '+f[1];
      li.appendChild(s);
      fk.appendChild(li);
    });
  }
  refresh();
})();
