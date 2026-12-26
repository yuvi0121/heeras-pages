(function(){
  var cv=document.getElementById('sky');
  var ctx=cv.getContext('2d');
  var hour=document.getElementById('hour');
  var hourtxt=document.getElementById('hourtxt');
  var sentence=document.getElementById('sentence');
  var brise=document.getElementById('brise');
  var bwarm=document.getElementById('bwarm');
  var blight=document.getElementById('blight');
  var note=document.getElementById('note');
  var add=document.getElementById('add');
  var clr=document.getElementById('clear');
  var logEl=document.getElementById('log');
  var KEY='heera-loaf-log';
  var entries=[];

  function load(){
    try{var s=localStorage.getItem(KEY);if(s)entries=JSON.parse(s)||[];}catch(e){}
  }
  function save(){
    try{localStorage.setItem(KEY,JSON.stringify(entries));}catch(e){}
  }
  function fmt(h){
    var hh=Math.floor(h)%24,mm=Math.round((h-Math.floor(h))*60);
    if(mm===60){mm=0;hh=(hh+1)%24;}
    return hh+':'+(mm<10?'0':'')+mm;
  }
  // invented model: sun height peaks at noon, dough rises with warmth, resets-ish overnight
  function sunHeight(h){return Math.max(0,Math.sin((h-6)/12*Math.PI));}
  function light(h){
    var s=sunHeight(h);
    var dawn=Math.max(0,1-Math.abs(h-6)/1.5)*0.3;
    var dusk=Math.max(0,1-Math.abs(h-18)/1.5)*0.3;
    return Math.min(1,s+dawn+dusk);
  }
  function warmth(h){
    // peaks a little after noon
    return Math.max(0.1,Math.sin((h-8)/12*Math.PI)*0.9+0.1);
  }
  function rise(h){
    // dough rises from 6:00 on, accumulating warmth; simple smooth curve capped at 1
    var t=Math.max(0,h-6);
    var r=1-Math.exp(-t/6);
    if(h>=18)r=Math.max(0.4,r-(h-18)*0.05);
    return Math.min(1,r);
  }
  function skyColors(h){
    var l=light(h);
    var top=[Math.round(5+l*80),Math.round(8+l*130),Math.round(26+l*190)];
    var bot=[Math.round(10+l*220),Math.round(14+l*150),Math.round(40+l*60)];
    if(h>5&&h<7.5||h>17&&h<19.5){bot=[230,120,70];}
    return ['rgb('+top+')','rgb('+bot+')'];
  }
  function describe(h){
    if(h<4)return 'Deep night. The dough sleeps under a cloth and the stars are out (check).';
    if(h<6)return 'Before dawn. A faint line of light, the bowl still cool.';
    if(h<9)return 'Morning. The sun climbs and the dough begins to puff.';
    if(h<13)return 'Late morning to noon. Warm light, the loaf is clearly bigger.';
    if(h<17)return 'Afternoon. Long warm hours; the dough domes up.';
    if(h<20)return 'Evening. Orange sky, the loaf is ready for the oven.';
    return 'Night again. Stars come back and the kitchen goes quiet.';
  }
  function stars(h){
    var l=light(h);
    var a=Math.max(0,1-l*2);
    if(a<=0)return;
    ctx.fillStyle='rgba(255,255,230,'+a.toFixed(2)+')';
    for(var i=0;i<40;i++){
      var x=(i*97)%480,y=(i*53)%110;
      ctx.fillRect(x,y,1.5,1.5);
    }
  }
  function draw(){
    var h=parseFloat(hour.value);
    var c=skyColors(h);
    var g=ctx.createLinearGradient(0,0,0,200);
    g.addColorStop(0,c[0]);g.addColorStop(1,c[1]);
    ctx.fillStyle=g;ctx.fillRect(0,0,480,200);
    stars(h);
    // sun or moon on an arc
    var f=(h%24)/24;
    var ang=f*Math.PI*2-Math.PI/2;
    var sx=240+Math.cos(ang)*200,sy=150+Math.sin(ang)*130;
    var day=h>=6&&h<=18;
    ctx.fillStyle=day?'#ffe27a':'#e8e8f0';
    ctx.beginPath();ctx.arc(sx,sy,day?16:11,0,6.3);ctx.fill();
    // hill
    ctx.fillStyle='#1d2a1d';
    ctx.beginPath();ctx.moveTo(0,200);ctx.lineTo(0,165);ctx.quadraticCurveTo(240,140,480,170);ctx.lineTo(480,200);ctx.fill();
    // loaf on the hill
    var r=rise(h);
    var lw=22+r*26,lh=6+r*22;
    ctx.fillStyle=h>16?'#c98a3c':'#ecd29c';
    ctx.beginPath();ctx.ellipse(240,162,lw,lh,0,Math.PI,0);ctx.fill();
    ctx.fillRect(240-lw,161,lw*2,4);
    // Heera
    var dx=300+Math.sin(h*0.9)*6;
    ctx.fillStyle='#ffd24a';ctx.beginPath();ctx.arc(dx,170,8,0,6.3);ctx.fill();
    ctx.fillStyle='#000';ctx.beginPath();ctx.arc(dx-3,169,1.5,0,6.3);ctx.fill();
    ctx.fillStyle='#b9b6d0';ctx.font='11px sans-serif';ctx.textAlign='center';
    ctx.fillText('Heera',dx,155);
    ctx.textAlign='left';
    ctx.fillText(fmt(h),8,16);
    // meters
    brise.style.width=Math.round(r*100)+'%';
    bwarm.style.width=Math.round(warmth(h)*100)+'%';
    blight.style.width=Math.round(light(h)*100)+'%';
    hourtxt.textContent=fmt(h);
    sentence.textContent=describe(h);
  }
  function renderLog(){
    logEl.innerHTML='';
    if(!entries.length){
      var li=document.createElement('li');
      li.textContent='Nothing written yet.';
      logEl.appendChild(li);
      return;
    }
    for(var i=entries.length-1;i>=0;i--){
      var e=entries[i];
      var li2=document.createElement('li');
      var sp=document.createElement('span');
      sp.textContent=e.text;
      var sm=document.createElement('small');
      sm.textContent=fmt(e.hour)+' / loaf '+Math.round(e.rise*100)+'%';
      li2.appendChild(sp);li2.appendChild(sm);
      logEl.appendChild(li2);
    }
  }
  function addNote(){
    var t=note.value.replace(/^\s+|\s+$/g,'');
    if(!t)return;
    var h=parseFloat(hour.value);
    entries.push({text:t,hour:h,rise:rise(h)});
    if(entries.length>50)entries.shift();
    note.value='';
    save();renderLog();
  }
  add.addEventListener('click',addNote);
  note.addEventListener('keydown',function(e){if(e.key==='Enter')addNote();});
  clr.addEventListener('click',function(){entries=[];save();renderLog();});
  hour.addEventListener('input',draw);
  load();renderLog();draw();
})();
