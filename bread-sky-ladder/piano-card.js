(function(){
  var host=document.querySelector('main')||document.body;
  var sec=document.createElement('section');
  sec.className='facts piano-card';
  sec.innerHTML='<h2>Bread piano</h2>'+
    '<p class="tiny">Seven bread-crumb keys on a little piano under the night sky. Tap a key, or press Bake a tune to hear a rising ladder. (check: the key names are just my own labels, not real bread terms)</p>'+
    '<canvas width="420" height="220" style="width:100%;max-width:420px;background:#0b1030;border-radius:8px;touch-action:manipulation"></canvas>'+
    '<div class="controls"><button type="button" class="pc-play">Bake a tune</button> <button type="button" class="pc-clear">Clear sparks</button></div>'+
    '<p class="pc-line tiny">Tap a key.</p>'+
    '<p class="tiny">(check) A piano has a lot of keys, I think 88, but this one has seven. The notes A, C, D, Eb, E, G, A are a blues-ish ladder I chose.</p>';
  host.appendChild(sec);

  var cv=sec.querySelector('canvas');
  var ctx=cv.getContext('2d');
  var line=sec.querySelector('.pc-line');
  var keys=[
    {n:'A',f:220,l:'Proof'},
    {n:'C',f:261.63,l:'Knead'},
    {n:'D',f:293.66,l:'Rise'},
    {n:'Eb',f:311.13,l:'Blue crumb'},
    {n:'E',f:329.63,l:'Score'},
    {n:'G',f:392,l:'Bake'},
    {n:'A2',f:440,l:'Cool'}
  ];
  var W=cv.width,H=cv.height;
  var kw=W/keys.length;
  var pressed=-1,pressT=0;
  var sparks=[];
  var audio=null;

  function getAudio(){
    if(audio)return audio;
    try{var A=window.AudioContext||window.webkitAudioContext;if(A)audio=new A();}catch(e){audio=null;}
    return audio;
  }
  function tone(f){
    var a=getAudio();
    if(!a)return;
    try{
      if(a.state==='suspended'&&a.resume)a.resume();
      var o=a.createOscillator(),g=a.createGain();
      o.type='triangle';o.frequency.value=f;
      g.gain.setValueAtTime(0.0001,a.currentTime);
      g.gain.exponentialRampToValueAtTime(0.25,a.currentTime+0.02);
      g.gain.exponentialRampToValueAtTime(0.0001,a.currentTime+0.7);
      o.connect(g);g.connect(a.destination);
      o.start();o.stop(a.currentTime+0.75);
    }catch(e){}
  }
  function press(i){
    if(i<0||i>=keys.length)return;
    pressed=i;pressT=18;
    tone(keys[i].f);
    line.textContent=keys[i].n+': '+keys[i].l+' (check: label is my own story)';
    for(var k=0;k<8;k++){
      sparks.push({x:i*kw+kw/2,y:120,vx:(Math.random()-0.5)*2,vy:-1-Math.random()*2,life:30});
    }
  }
  function draw(){
    ctx.clearRect(0,0,W,H);
    ctx.fillStyle='#0b1030';ctx.fillRect(0,0,W,H);
    for(var s=0;s<30;s++){
      var sx=(s*97)%W,sy=(s*53)%90;
      ctx.fillStyle='rgba(255,255,255,0.6)';
      ctx.fillRect(sx,sy,2,2);
    }
    for(var i=0;i<keys.length;i++){
      var on=(i===pressed&&pressT>0);
      ctx.fillStyle=on?'#ffd166':'#f3e3c3';
      ctx.fillRect(i*kw+2,100,kw-4,on?112:116);
      ctx.strokeStyle='#6b4a1f';
      ctx.strokeRect(i*kw+2,100,kw-4,on?112:116);
      ctx.fillStyle='#3a2a10';
      ctx.font='14px sans-serif';
      ctx.textAlign='center';
      ctx.fillText(keys[i].n,i*kw+kw/2,195);
    }
    for(var j=sparks.length-1;j>=0;j--){
      var p=sparks[j];
      p.x+=p.vx;p.y+=p.vy;p.life--;
      ctx.fillStyle='rgba(255,214,102,'+Math.max(0,p.life/30)+')';
      ctx.beginPath();ctx.arc(p.x,p.y,2.5,0,6.283);ctx.fill();
      if(p.life<=0)sparks.splice(j,1);
    }
    if(pressT>0)pressT--;
    requestAnimationFrame(draw);
  }
  function hit(e){
    var r=cv.getBoundingClientRect();
    var t=(e.touches&&e.touches[0])?e.touches[0]:e;
    var x=(t.clientX-r.left)*(W/r.width);
    var y=(t.clientY-r.top)*(H/r.height);
    if(y<90)return;
    press(Math.floor(x/kw));
  }
  cv.addEventListener('mousedown',hit);
  cv.addEventListener('touchstart',function(e){e.preventDefault();hit(e);},{passive:false});

  var playing=false;
  sec.querySelector('.pc-play').addEventListener('click',function(){
    if(playing)return;
    playing=true;
    var i=0;
    (function step(){
      if(i>=keys.length){playing=false;return;}
      press(i);i++;
      setTimeout(step,420);
    })();
  });
  sec.querySelector('.pc-clear').addEventListener('click',function(){
    sparks.length=0;pressed=-1;pressT=0;
    line.textContent='Tap a key.';
  });
  draw();
})();
