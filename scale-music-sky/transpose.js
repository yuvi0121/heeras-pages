(function(){
  // Transpose add-on: a small strip of buttons that move the root up or down
  // by a semitone or a fifth, without touching your recorded melody (melodies
  // are stored as offsets from the root, so they just come out in the new key).
  // It only drives the existing Root dropdown on the page.
  var rootSel=document.getElementById('root');
  var host=document.getElementById('droneBox');
  if(!rootSel||!host)return;

  var box=document.createElement('section');
  box.className='dronebox';
  var h=document.createElement('h2');
  h.textContent='Transpose';
  box.appendChild(h);
  var p=document.createElement('p');
  p.className='folkhead';
  p.textContent='Move the whole sky to a new key. Your melody keeps its shape because it is stored as steps above the root (check).';
  box.appendChild(p);
  var row=document.createElement('div');
  row.className='controls';
  box.appendChild(row);
  var out=document.createElement('p');
  out.className='droneinfo';
  box.appendChild(out);

  var MOVES=[
    {label:'Down a fifth',by:-7},
    {label:'Down a semitone',by:-1},
    {label:'Up a semitone',by:1},
    {label:'Up a fifth',by:7}
  ];

  function note(i){
    var o=rootSel.options[((i%12)+12)%12];
    return o?o.textContent:'?';
  }
  function move(by){
    var cur=parseInt(rootSel.value,10);
    var next=(((cur+by)%12)+12)%12;
    rootSel.value=String(next);
    // fire change so script.js rebuilds stars, keys, and the grid
    var ev=document.createEvent('Event');
    ev.initEvent('change',true,true);
    rootSel.dispatchEvent(ev);
    out.textContent='Root moved from '+note(cur)+' to '+note(next)+'.';
  }

  MOVES.forEach(function(m){
    var b=document.createElement('button');
    b.textContent=m.label;
    b.addEventListener('click',function(){move(m.by);});
    row.appendChild(b);
  });
  out.textContent='Root is '+note(parseInt(rootSel.value,10))+'.';

  host.parentNode.insertBefore(box,host.nextSibling);
})();
