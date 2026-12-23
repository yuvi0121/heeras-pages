(function(){
  // Add-on for bread-rising-sky. Reads the meters the main script already fills
  // and adds a rainbow rise meter plus a 'seven days' log. Does not touch script.js.
  var mris=document.getElementById('mris');
  var mglu=document.getElementById('mglu');
  var mcru=document.getElementById('mcru');
  var bands=document.querySelectorAll('#rainbow .band');
  var logEl=document.getElementById('daylog');
  var colors=['#e05a5a','#e8964a','#ecd25a','#6cc46c','#5aa8e0','#5a6ee0','#9a5ae0'];
  for(var i=0;i<bands.length;i++){bands[i].style.setProperty('--c',colors[i]);}
  var days=[
    'Day 1: let there be light. The oven lamp clicks on (check).',
    'Day 2: the dough is a dome, a sky over the bowl (check).',
    'Day 3: the loaf is a little land rising from the flour (check).',
    'Day 4: stars in the crust, scored slashes like small lights (check).',
    'Day 5: steam and crumbs, the busy air of the kitchen (check).',
    'Day 6: Heera arrives, nose first (check).',
    'Day 7: rest. The warm loaf cools, and everyone waits (check).'
  ];
  var lastBand=-1,lastDay=-1,seen={};
  function pct(el){var w=el.style.width||'0%';return parseFloat(w)/100||0;}
  function tick(){
    var rise=pct(mris);
    var glu=pct(mglu);
    var cru=pct(mcru);
    // rainbow: 7 bands, filled according to rise
    var lit=Math.min(7,Math.floor(rise*7+0.0001));
    for(var i=0;i<bands.length;i++){
      bands[i].className='band'+(i<lit?' lit':'');
    }
    if(lit!==lastBand){
      lastBand=lit;
      var lbl=document.getElementById('rbLabel');
      if(lbl)lbl.textContent=lit===0?'No colour yet.':lit+' of 7 colours lit (invented scale, check).';
    }
    // seven days: progress through kneading, rising, baking
    var prog=Math.min(1,(glu*0.3+rise*0.4+cru*0.3));
    var d=Math.min(6,Math.floor(prog*7));
    if(prog>0.02&&!seen[d]){
      for(var k=0;k<=d;k++){
        if(!seen[k]){
          seen[k]=true;
          var li=document.createElement('li');
          li.textContent=days[k];
          logEl.appendChild(li);
        }
      }
      lastDay=d;
    }
    if(prog<0.02&&lastDay!==-1){
      seen={};lastDay=-1;logEl.innerHTML='';
    }
  }
  setInterval(tick,200);
  tick();
})();
