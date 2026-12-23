(function(){
  // Add-on for bread-rising-sky: a dog-nose smell panel.
  // Reads the three existing meters (gluten, rise, crust) and shows an
  // invented scent profile. Does not touch script.js or extras.js.
  var mglu=document.getElementById('mglu');
  var mris=document.getElementById('mris');
  var mcru=document.getElementById('mcru');
  var box=document.getElementById('smellbars');
  var line=document.getElementById('smellline');
  var nose=document.getElementById('nosepow');
  var nlab=document.getElementById('noselab');
  if(!box||!mglu)return;
  var notes=[
    {key:'flour',name:'Raw flour',col:'#f3e2bd'},
    {key:'yeast',name:'Yeasty sourness',col:'#c9d98a'},
    {key:'alcohol',name:'Faint alcohol',col:'#9fd8ff'},
    {key:'toast',name:'Toasty crust',col:'#d9964a'},
    {key:'caramel',name:'Caramel edge',col:'#b8602a'}
  ];
  var fills={};
  notes.forEach(function(n){
    var row=document.createElement('div');row.className='row';
    var nm=document.createElement('span');nm.className='name';nm.textContent=n.name;
    var tr=document.createElement('div');tr.className='track';
    var f=document.createElement('div');f.className='fill';f.style.background=n.col;
    tr.appendChild(f);row.appendChild(nm);row.appendChild(tr);box.appendChild(row);
    fills[n.key]=f;
  });
  function pct(el){return (parseFloat(el.style.width)||0)/100;}
  function clamp(x){return Math.max(0,Math.min(1,x));}
  var lastText='';
  function tick(){
    var glu=pct(mglu),ris=pct(mris),cru=pct(mcru);
    var power=nose?parseInt(nose.value,10)/10:0.5;
    var v={
      flour:clamp(0.9-ris*0.7-cru*0.9+glu*0.1),
      yeast:clamp(ris*1.1-cru*0.6),
      alcohol:clamp(ris*0.6-cru*0.8),
      toast:clamp(cru*1.2),
      caramel:clamp((cru-0.5)*2)
    };
    notes.forEach(function(n){
      fills[n.key].style.width=(clamp(v[n.key]*(0.4+power))*100)+'%';
    });
    var t;
    if(cru>0.8)t='A big warm toasty cloud: Heera would not leave the kitchen (check).';
    else if(cru>0.2)t='Crust smell starting under the steam (check).';
    else if(ris>0.6)t='Sour yeasty air over the bowl, a dog could tell this from far off (check).';
    else if(ris>0.2)t='Yeast waking up, a little tang in the dough (check).';
    else if(glu>0.2)t='Warm wet flour. Worked dough smells different from dry flour (check).';
    else t='Dry flour, hardly anything at all (check).';
    if(t!==lastText){lastText=t;if(line)line.textContent=t;}
    if(nlab)nlab.textContent='Nose power '+nose.value+'/10 (invented scale, check).';
  }
  if(nose)nose.addEventListener('input',tick);
  setInterval(tick,250);
  tick();
})();
