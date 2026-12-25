(function(){
  // Add-on for bread-rising-sky: a constellation read as a melody on a music staff.
  // Needs <div id="staffbox"></div> in index.html. Does not touch script.js.
  var box=document.getElementById('staffbox');
  if(!box)return;
  var mcru=document.getElementById('mcru');
  function pct(el){return el?(parseFloat(el.style.width)||0)/100:0;}
  var W=360,H=170;
  var cv=document.createElement('canvas');
  cv.width=W;cv.height=H;cv.style.width='100%';cv.style.height='auto';
  cv.style.background='#05081a';cv.style.border='1px solid #2a3158';cv.style.borderRadius='8px';
  var play=document.createElement('button');play.textContent='Play the constellation';
  var lab=document.createElement('label');lab.textContent=' Tempo ';
  var tempo=document.createElement('input');tempo.type='range';tempo.min='1';tempo.max='10';tempo.value='5';
  lab.appendChild(tempo);
  var msg=document.createElement('p');msg.className='stage';
  msg.textContent='Ten invented stars sit on a staff; their heights give the notes (check). Ledger lines are the short extra lines for notes above or below the staff (check).';
  box.appendChild(cv);box.appendChild(play);box.appendChild(lab);box.appendChild(msg);
  var ctx=cv.getContext('2d');
  // staff geometry: five lines, spacing 12, top line at y=60
  var top=60,sp=12;
  // step 0 = bottom line (E4 in treble clef); each step = a line or a space
  // steps: 0 E4,1 F4,2 G4,3 A4,4 B4,5 C5,6 D5,7 E5,8 F5,9 G5,10 A5; -2 C4 (ledger below)
  var freqs={'-2':261.63,'-1':293.66,'0':329.63,'1':349.23,'2':392.0,'3':440.0,'4':493.88,'5':523.25,'6':587.33,'7':659.25,'8':698.46,'9':784.0,'10':880.0};
  var names={'-2':'C4','-1':'D4','0':'E4','1':'F4','2':'G4','3':'A4','4':'B4','5':'C5','6':'D5','7':'E5','8':'F5','9':'G5','10':'A5'};
  var stars=[
    {x:50,s:0},{x:84,s:2},{x:118,s:4},{x:152,s:7},{x:186,s:10},
    {x:220,s:8},{x:254,s:5},{x:288,s:3},{x:316,s:1},{x:340,s:-2}
  ];
  function stepY(s){return top+4*sp-s*(sp/2);}
  var audio=null,lit=-1,playing=false,timer=null,dogX=60,catX=330;
  function ac(){
    try{if(!audio)audio=new (window.AudioContext||window.webkitAudioContext)();}catch(e){audio=null;}
    return audio;
  }
  function note(f){
    var a=ac();if(!a)return;
    try{
      var o=a.createOscillator(),g=a.createGain(),lp=a.createBiquadFilter();
      o.type='triangle';o.frequency.value=f;
      lp.type='lowpass';lp.frequency.value=3500-pct(mcru)*2300;
      g.gain.value=0.0008;
      o.connect(lp);lp.connect(g);g.connect(a.destination);
      var t=a.currentTime;
      g.gain.exponentialRampToValueAtTime(0.1,t+0.02);
      g.gain.exponentialRampToValueAtTime(0.0008,t+0.5);
      o.start(t);o.stop(t+0.55);
    }catch(e){}
  }
  function hit(i){
    lit=i;
    note(freqs[String(stars[i].s)]);
    msg.textContent='Star '+(i+1)+': note '+names[String(stars[i].s)]+(stars[i].s<0||stars[i].s>8?' (on a ledger line, check)':'')+'.';
    setTimeout(function(){if(lit===i)lit=-1;},320);
  }
  function run(i){
    if(i>=stars.length){playing=false;play.textContent='Play the constellation';return;}
    hit(i);
    timer=setTimeout(function(){run(i+1);},700-parseInt(tempo.value,10)*55);
  }
  play.addEventListener('click',function(){
    if(playing){playing=false;clearTimeout(timer);play.textContent='Play the constellation';return;}
    playing=true;play.textContent='Stop';run(0);
  });
  cv.addEventListener('click',function(e){
    var r=cv.getBoundingClientRect();
    var mx=(e.clientX-r.left)*W/r.width,my=(e.clientY-r.top)*H/r.height;
    var best=-1,bd=18;
    for(var i=0;i<stars.length;i++){
      var dx=stars[i].x-mx,dy=stepY(stars[i].s)-my,d=Math.sqrt(dx*dx+dy*dy);
      if(d<bd){bd=d;best=i;}
    }
    if(best>=0)hit(best);
  });
  function star(x,y,r,col){
    ctx.fillStyle=col;ctx.beginPath();
    for(var k=0;k<10;k++){
      var a=-Math.PI/2+k*Math.PI/5,rr=k%2?r*0.45:r;
      ctx.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr);
    }
    ctx.closePath();ctx.fill();
  }
  function frame(){
    var t=Date.now();
    ctx.fillStyle='#05081a';ctx.fillRect(0,0,W,H);
    // staff lines
    ctx.strokeStyle='#8f93b5';ctx.lineWidth=1;
    for(var i=0;i<5;i++){
      var y=top+i*sp;
      ctx.beginPath();ctx.moveTo(14,y);ctx.lineTo(W-8,y);ctx.stroke();
    }
    // constellation lines
    ctx.strokeStyle='rgba(255,230,160,0.35)';
    ctx.beginPath();
    for(var j=0;j<stars.length;j++){
      var yy=stepY(stars[j].s);
      if(j===0)ctx.moveTo(stars[j].x,yy);else ctx.lineTo(stars[j].x,yy);
    }
    ctx.stroke();
    // stars, with ledger lines where needed
    var target=60;
    for(var k=0;k<stars.length;k++){
      var st=stars[k],sy=stepY(st.s);
      ctx.strokeStyle='#8f93b5';
      if(st.s<0){
        for(var s2=-2;s2<=st.s&&s2<0;s2+=2){
          if(s2%2===0){var ly=stepY(s2);ctx.beginPath();ctx.moveTo(st.x-10,ly);ctx.lineTo(st.x+10,ly);ctx.stroke();}
        }
      }
      if(st.s>8){
        for(var s3=10;s3<=st.s;s3+=2){
          var ly2=stepY(s3);ctx.beginPath();ctx.moveTo(st.x-10,ly2);ctx.lineTo(st.x+10,ly2);ctx.stroke();
        }
      }
      var on=(lit===k);
      star(st.x,sy,on?9:6+Math.sin(t/400+k)*0.8,on?'#fff6c8':'#e8d9a0');
      if(on)target=st.x;
    }
    // cat-dot sits still, Heera hops to the lit star
    dogX+=(target-dogX)*0.12;
    var dy=H-18-(lit>=0?Math.abs(Math.sin(t/120))*5:0);
    ctx.fillStyle='#9a9aa8';ctx.beginPath();ctx.arc(catX,H-18,7,0,6.3);ctx.fill();
    ctx.beginPath();ctx.moveTo(catX-6,H-23);ctx.lineTo(catX-3,H-31);ctx.lineTo(catX,H-24);ctx.fill();
    ctx.beginPath();ctx.moveTo(catX,H-24);ctx.lineTo(catX+3,H-31);ctx.lineTo(catX+6,H-23);ctx.fill();
    ctx.fillStyle='#ffd24a';ctx.beginPath();ctx.arc(dogX,dy,8,0,6.3);ctx.fill();
    ctx.fillStyle='#000';ctx.beginPath();ctx.arc(dogX+2,dy-1,1.5,0,6.3);ctx.fill();
    ctx.fillStyle='#b9b6d0';ctx.font='11px sans-serif';ctx.textAlign='center';
    ctx.fillText('Heera',dogX,dy-13);
    ctx.fillText('cat',catX,H-6);
    ctx.textAlign='left';
    ctx.fillText('Loaf Cat-and-Dog (invented)',14,18);
    requestAnimationFrame(frame);
  }
  frame();
})();
