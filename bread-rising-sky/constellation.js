(function(){
  // Add-on for bread-rising-sky: a 'Loaf constellation' you draw by tapping stars.
  // Needs <div id="conbox"></div> in index.html. Does not touch script.js.
  // The stars are invented. Any real-sky claims are tagged (check).
  var box=document.getElementById('conbox');
  if(!box)return;
  var mris=document.getElementById('mris');
  var mcru=document.getElementById('mcru');
  var cv=document.createElement('canvas');
  cv.width=360;cv.height=200;cv.style.width='100%';cv.style.height='auto';
  cv.style.background='#05081a';cv.style.border='1px solid #2a3158';cv.style.borderRadius='8px';
  cv.style.touchAction='manipulation';
  var undo=document.createElement('button');undo.textContent='Undo line';
  var clr=document.createElement('button');clr.textContent='Clear sky';
  var shape=document.createElement('button');shape.textContent='Show the Loaf pattern';
  var msg=document.createElement('p');msg.className='stage';
  msg.textContent='Tap one star, then another, to join them. People have drawn pictures in star patterns for a very long time (check).';
  box.appendChild(cv);box.appendChild(undo);box.appendChild(clr);box.appendChild(shape);box.appendChild(msg);
  var ctx=cv.getContext('2d');
  // invented stars (x,y,size)
  var stars=[[40,150,2.2],[80,110,2.6],[120,80,2],[170,60,3],[220,75,2.4],[265,100,2],[305,140,2.6],[230,150,2],[150,160,2.4],[100,170,1.8],[60,60,1.8],[320,50,2],[200,30,1.6],[30,100,1.5],[280,175,1.7]];
  // a loaf-shaped dome pattern: indexes in order (check: invented, not a real constellation)
  var pattern=[0,1,2,3,4,5,6,7,8,9,0];
  var lines=[],sel=-1,showPat=false,dogX=30,dogI=0,tw=[];
  for(var i=0;i<stars.length;i++)tw.push(Math.random()*6.3);
  function pct(el){return el?(parseFloat(el.style.width)||0)/100:0;}
  function near(x,y){
    var best=-1,bd=18;
    for(var i=0;i<stars.length;i++){
      var dx=stars[i][0]-x,dy=stars[i][1]-y,d=Math.sqrt(dx*dx+dy*dy);
      if(d<bd){bd=d;best=i;}
    }
    return best;
  }
  function has(a,b){
    for(var i=0;i<lines.length;i++){
      if((lines[i][0]===a&&lines[i][1]===b)||(lines[i][0]===b&&lines[i][1]===a))return true;
    }
    return false;
  }
  function patDone(){
    var n=0;
    for(var i=0;i<pattern.length-1;i++)if(has(pattern[i],pattern[i+1]))n++;
    return n;
  }
  function pos(e){
    var r=cv.getBoundingClientRect();
    var p=e.touches?e.touches[0]:e;
    return [(p.clientX-r.left)*360/r.width,(p.clientY-r.top)*200/r.height];
  }
  cv.addEventListener('click',function(e){
    var p=pos(e),i=near(p[0],p[1]);
    if(i<0){sel=-1;return;}
    if(sel<0){sel=i;msg.textContent='Star '+(i+1)+' picked. Tap another to draw a line.';return;}
    if(sel===i){sel=-1;return;}
    if(!has(sel,i)){
      lines.push([sel,i]);
      var done=patDone(),tot=pattern.length-1;
      if(done===tot)msg.textContent='A whole loaf dome! Ancient sky-watchers are said to have named shapes after things from daily life (check).';
      else msg.textContent='Line drawn. '+lines.length+' line'+(lines.length===1?'':'s')+' so far; '+done+' of '+tot+' loaf-pattern lines found.';
    }
    sel=i;
    tone(300+i*40);
  });
  undo.addEventListener('click',function(){lines.pop();sel=-1;msg.textContent='Last line removed.';});
  clr.addEventListener('click',function(){lines=[];sel=-1;msg.textContent='A clean sky (check).';});
  shape.addEventListener('click',function(){
    showPat=!showPat;
    shape.textContent=showPat?'Hide the Loaf pattern':'Show the Loaf pattern';
  });
  var audio=null;
  function tone(f){
    try{
      if(!audio)audio=new (window.AudioContext||window.webkitAudioContext)();
      var o=audio.createOscillator(),g=audio.createGain();
      o.type='sine';o.frequency.value=f;g.gain.value=0.001;
      o.connect(g);g.connect(audio.destination);
      var t=audio.currentTime;
      g.gain.exponentialRampToValueAtTime(0.05,t+0.01);
      g.gain.exponentialRampToValueAtTime(0.0008,t+0.3);
      o.start(t);o.stop(t+0.35);
    }catch(e){}
  }
  function frame(){
    var t=Date.now()/1000;
    var ris=pct(mris),cru=pct(mcru);
    ctx.fillStyle='#05081a';ctx.fillRect(0,0,360,200);
    // faint pattern guide
    if(showPat){
      ctx.strokeStyle='rgba(255,210,74,0.25)';ctx.setLineDash([4,4]);ctx.lineWidth=1;
      ctx.beginPath();
      for(var i=0;i<pattern.length;i++){
        var s=stars[pattern[i]];
        if(i===0)ctx.moveTo(s[0],s[1]);else ctx.lineTo(s[0],s[1]);
      }
      ctx.stroke();ctx.setLineDash([]);
    }
    // lines: glow warmer when the crust is darker
    ctx.strokeStyle=cru>0.3?'#e8964a':'#9ab8ff';ctx.lineWidth=1.6;
    for(var j=0;j<lines.length;j++){
      var a=stars[lines[j][0]],b=stars[lines[j][1]];
      ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.stroke();
    }
    // stars twinkle faster as the dough rises
    for(var k=0;k<stars.length;k++){
      var s2=stars[k];
      var a2=0.6+0.4*Math.sin(t*(1.5+ris*3)+tw[k]);
      ctx.fillStyle='rgba(255,255,240,'+a2+')';
      ctx.beginPath();ctx.arc(s2[0],s2[1],s2[2]+(k===sel?1.5:0),0,6.3);ctx.fill();
      if(k===sel){ctx.strokeStyle='#ffd24a';ctx.lineWidth=1;ctx.beginPath();ctx.arc(s2[0],s2[1],8,0,6.3);ctx.stroke();}
    }
    // Heera trots from star to star along the pattern
    var tgt=stars[pattern[dogI%pattern.length]];
    var dx=tgt[0]-dogX;
    dogX+=dx*0.03;
    var dogY=(typeof dogY==='number'?0:0);
    ctx._dy=(ctx._dy===undefined?tgt[1]:ctx._dy);
    ctx._dy+=(tgt[1]-ctx._dy)*0.03;
    if(Math.abs(dx)<3&&Math.abs(tgt[1]-ctx._dy)<3)dogI++;
    ctx.fillStyle='#ffd24a';ctx.beginPath();ctx.arc(dogX,ctx._dy-10,6,0,6.3);ctx.fill();
    ctx.fillStyle='#000';ctx.beginPath();ctx.arc(dogX+2,ctx._dy-11,1.2,0,6.3);ctx.fill();
    ctx.fillStyle='#b9b6d0';ctx.font='10px sans-serif';ctx.textAlign='center';
    ctx.fillText('Heera',dogX,ctx._dy-20);
    ctx.textAlign='left';
    ctx.fillText('stars: '+stars.length+'  lines: '+lines.length,8,194);
    requestAnimationFrame(frame);
  }
  frame();
})();
