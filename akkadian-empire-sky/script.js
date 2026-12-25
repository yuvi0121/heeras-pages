(function(){
  // ---------- audio helper (safe if blocked) ----------
  var audio=null;
  function tone(f,dur,vol,type){
    try{
      if(!audio)audio=new (window.AudioContext||window.webkitAudioContext)();
      var o=audio.createOscillator(),g=audio.createGain();
      o.type=type||'sine';o.frequency.value=f;g.gain.value=0.001;
      o.connect(g);g.connect(audio.destination);
      var t=audio.currentTime;
      g.gain.exponentialRampToValueAtTime(vol||0.06,t+0.02);
      g.gain.exponentialRampToValueAtTime(0.0008,t+(dur||0.4));
      o.start(t);o.stop(t+(dur||0.4)+0.05);
    }catch(e){}
  }

  // ---------- river map ----------
  var mc=document.getElementById('map'),mx=mc.getContext('2d');
  // invented city-stars (names are real-ish place names; positions are NOT geography)
  var cities=[
    {n:'Akkad',x:70,y:150},
    {n:'Kish',x:130,y:100},
    {n:'Nippur',x:200,y:130},
    {n:'Ur',x:250,y:185},
    {n:'Susa',x:315,y:90},
    {n:'Mari',x:170,y:45}
  ];
  var at=0,toIdx=0,prog=1,dogX=cities[0].x,dogY=cities[0].y;
  var mapmsg=document.getElementById('mapmsg');
  var cityNotes=[
    'Akkad: the capital city, whose exact site has never been firmly found (check).',
    'Kish: an old Sumerian city; Sargon is said to have served its king before rising (check).',
    'Nippur: a religious centre, associated with the god Enlil (check).',
    'Ur: a southern city, later famous for its ziggurat (check).',
    'Susa: a city to the east, in Elam, said to have been brought under Akkadian rule (check).',
    'Mari: a city up the Euphrates, said to have been under Akkadian influence (check).'
  ];
  function go(i){
    if(i===at&&prog>=1)return;
    at=toIdx;toIdx=i;prog=0;
    mapmsg.textContent=cityNotes[i];
    tone(220+i*60,0.5,0.05,'triangle');
  }
  document.getElementById('walk').addEventListener('click',function(){go((toIdx+1)%cities.length);});
  document.getElementById('reset').addEventListener('click',function(){
    at=0;toIdx=0;prog=1;dogX=cities[0].x;dogY=cities[0].y;
    mapmsg.textContent='Back at Akkad. The map is a toy, not to scale (check).';
  });
  mc.addEventListener('click',function(e){
    var r=mc.getBoundingClientRect();
    var x=(e.clientX-r.left)*mc.width/r.width,y=(e.clientY-r.top)*mc.height/r.height;
    var best=-1,bd=900;
    cities.forEach(function(c,i){var d=(c.x-x)*(c.x-x)+(c.y-y)*(c.y-y);if(d<bd){bd=d;best=i;}});
    if(best>=0&&bd<1600)go(best);
  });
  function drawMap(t){
    mx.fillStyle='#05081a';mx.fillRect(0,0,360,220);
    // two rivers (invented, loosely Tigris and Euphrates)
    mx.lineWidth=5;mx.lineCap='round';
    mx.strokeStyle='#2b5a9a';
    mx.beginPath();mx.moveTo(190,0);mx.bezierCurveTo(230,60,150,110,230,220);mx.stroke();
    mx.strokeStyle='#3b73b8';
    mx.beginPath();mx.moveTo(110,0);mx.bezierCurveTo(90,70,170,140,150,220);mx.stroke();
    // route lines between neighbours
    mx.lineWidth=1;mx.strokeStyle='rgba(255,210,74,0.25)';
    for(var i=0;i<cities.length-1;i++){
      mx.beginPath();mx.moveTo(cities[i].x,cities[i].y);mx.lineTo(cities[i+1].x,cities[i+1].y);mx.stroke();
    }
    // city stars
    cities.forEach(function(c,i){
      var tw=3+Math.sin(t/400+i)*0.8;
      mx.fillStyle=(i===toIdx)?'#ffd24a':'#e8e6f5';
      mx.beginPath();mx.arc(c.x,c.y,tw,0,6.3);mx.fill();
      mx.fillStyle='#b9b6d0';mx.font='11px sans-serif';mx.textAlign='center';
      mx.fillText(c.n,c.x,c.y-9);
    });
    // Heera walks
    if(prog<1){
      prog=Math.min(1,prog+0.012);
      var a=cities[at],b=cities[toIdx];
      dogX=a.x+(b.x-a.x)*prog;
      dogY=a.y+(b.y-a.y)*prog+Math.sin(prog*20)*1.5;
    }
    mx.fillStyle='#ffd24a';mx.beginPath();mx.arc(dogX,dogY+14,7,0,6.3);mx.fill();
    mx.fillStyle='#000';mx.beginPath();mx.arc(dogX+2,dogY+13,1.4,0,6.3);mx.fill();
    mx.fillStyle='#b9b6d0';mx.font='10px sans-serif';mx.fillText('Heera',dogX,dogY+30);
  }

  // ---------- moon month ----------
  var oc=document.getElementById('moon'),ox=oc.getContext('2d');
  var dayEl=document.getElementById('day'),moonmsg=document.getElementById('moonmsg');
  var playing=false,playTimer=null;
  function phaseName(d){
    // 0 new ... 14.75 full ... 29.5 new (a synodic month is about 29.5 days (check))
    if(d<1||d>28)return 'new moon';
    if(d<7)return 'waxing crescent';
    if(d<8.5)return 'first quarter';
    if(d<14)return 'waxing gibbous';
    if(d<16)return 'full moon';
    if(d<21)return 'waning gibbous';
    if(d<23)return 'last quarter';
    return 'waning crescent';
  }
  function drawMoon(){
    var d=parseInt(dayEl.value,10);
    ox.fillStyle='#05081a';ox.fillRect(0,0,360,120);
    // eight small moons for reference
    var cx=180,cy=60,R=40;
    // lit fraction via cosine of phase angle
    var ang=d/29.5*Math.PI*2;
    ox.fillStyle='#2a3158';ox.beginPath();ox.arc(cx,cy,R,0,6.3);ox.fill();
    // draw lit part: right half lit when waxing
    ox.fillStyle='#f3e8c0';
    ox.beginPath();
    var waxing=d<=14.75;
    ox.arc(cx,cy,R,-Math.PI/2,Math.PI/2,!waxing);
    var k=Math.cos(ang); // 1 new, -1 full
    ox.ellipse(cx,cy,Math.abs(k)*R,R,0,Math.PI/2,-Math.PI/2,(waxing?(k>0):(k<0))?false:true);
    ox.fill();
    ox.strokeStyle='#4a548a';ox.beginPath();ox.arc(cx,cy,R,0,6.3);ox.stroke();
    ox.fillStyle='#b9b6d0';ox.font='12px sans-serif';ox.textAlign='left';
    ox.fillText('day '+d,10,18);
    moonmsg.textContent='Day '+d+': '+phaseName(d)+'. Many ancient calendars in Mesopotamia are said to have followed the Moon, with a month starting at the first thin crescent (check).';
  }
  dayEl.addEventListener('input',function(){drawMoon();tone(200+parseInt(dayEl.value,10)*8,0.15,0.03);});
  document.getElementById('play').addEventListener('click',function(){
    playing=!playing;
    this.textContent=playing?'Stop':'Play the month';
    if(playing){
      playTimer=setInterval(function(){
        var v=(parseInt(dayEl.value,10)+1)%30;dayEl.value=v;drawMoon();
      },300);
    }else{clearInterval(playTimer);}
  });

  // ---------- rainbow bands ----------
  var cols=['#e0453a','#f08a2c','#f2d33a','#4fb55a','#3a8fd6','#4a55c9','#8e4ac9'];
  var names=['one','two','three','four','five','six','seven'];
  var bwrap=document.getElementById('bands');
  cols.forEach(function(c,i){
    var b=document.createElement('button');
    b.style.background=c;b.textContent=names[i];
    b.addEventListener('click',function(){tone(262*Math.pow(2,[0,2,4,5,7,9,11][i]/12),0.5,0.07,'triangle');});
    bwrap.appendChild(b);
  });

  // ---------- conjunction ----------
  var jc=document.getElementById('conj'),jx=jc.getContext('2d');
  var gap=document.getElementById('gap'),conjmsg=document.getElementById('conjmsg');
  var lastClose=false;
  function drawConj(){
    var g=parseInt(gap.value,10);
    jx.fillStyle='#05081a';jx.fillRect(0,0,360,100);
    // ecliptic line
    jx.strokeStyle='rgba(255,210,74,0.3)';jx.beginPath();jx.moveTo(10,50);jx.lineTo(350,50);jx.stroke();
    var x1=180-g*1.4,x2=180+g*1.4;
    jx.fillStyle='#e8e6f5';jx.beginPath();jx.arc(x1,50,6,0,6.3);jx.fill();
    jx.fillStyle='#f2a24a';jx.beginPath();jx.arc(x2,50,5,0,6.3);jx.fill();
    var close=g<8;
    if(close){
      jx.strokeStyle='#ffd24a';jx.beginPath();jx.arc(180,50,16,0,6.3);jx.stroke();
      if(!lastClose)tone(523,0.6,0.07,'sine');
    }
    lastClose=close;
    conjmsg.textContent=close
      ?'A conjunction: two lights look very close in the sky. Early skywatchers are said to have recorded such meetings of the Moon and planets, and later Babylonian astronomy was careful about them (check).'
      :'Slide the gap to zero to bring the two lights together. In real life it only looks like they touch; they are far apart in space (check).';
  }
  gap.addEventListener('input',drawConj);

  // ---------- facts ----------
  var facts=[
    'The Akkadian Empire is often called one of the first empires, centred on the city of Akkad (check).',
    'Sargon of Akkad is the name most linked with its founding (check).',
    'Akkadian is a Semitic language written in cuneiform on clay tablets (check).',
    'Sargon\'s daughter Enheduanna is said to be among the earliest named authors, a priestess-poet (check).',
    'The empire is said to have ended after a period of decline, with a possible drought and invasions as causes, which scholars still discuss (check).',
    'All dates, distances and positions on this page are invented or rounded. Please look up real sources (check).'
  ];
  var fl=document.getElementById('facts');
  facts.forEach(function(f){var li=document.createElement('li');li.textContent=f;fl.appendChild(li);});

  // ---------- loop ----------
  drawMoon();drawConj();
  function loop(t){drawMap(t);requestAnimationFrame(loop);}
  requestAnimationFrame(loop);
})();
