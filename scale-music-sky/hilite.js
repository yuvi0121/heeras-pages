(function(){
  // Highlight add-on: while the recorded melody plays, light the matching
  // column of the Melody grid so you can follow along. It only watches the
  // keyboard strip's 'lit' class and the grid DOM; it does not touch script.js.
  var grid=document.getElementById('seqGrid');
  var kb=document.getElementById('kb');
  var info=document.getElementById('seqInfo');
  if(!grid||!kb)return;

  var lastCol=-1;
  var litSemi=-1;

  function cells(){return grid.querySelectorAll('[data-semi],[data-row],td,.cell');}

  function clearMarks(){
    var old=grid.querySelectorAll('.hl');
    for(var i=0;i<old.length;i++)old[i].classList.remove('hl');
  }

  function currentLitSemi(){
    var keys=kb.querySelectorAll('.key');
    for(var s=0;s<keys.length;s++){
      if(keys[s].classList.contains('lit'))return s;
    }
    return -1;
  }

  function mark(){
    var s=currentLitSemi();
    if(s===litSemi)return;
    litSemi=s;
    clearMarks();
    if(s<0)return;
    // mark every grid cell carrying this semitone value, by whichever attribute the grid uses
    var hit=grid.querySelectorAll('[data-semi="'+s+'"],[data-row="'+s+'"]');
    for(var i=0;i<hit.length;i++)hit[i].classList.add('hl');
  }

  // watch the keyboard strip for lit/unlit changes
  try{
    var mo=new MutationObserver(mark);
    mo.observe(kb,{attributes:true,subtree:true,attributeFilter:['class']});
  }catch(e){}

  // inject a little style so the highlight shows even if seq.css has no .hl rule
  var st=document.createElement('style');
  st.textContent='#seqGrid .hl{outline:2px solid #ffe9a8;box-shadow:0 0 8px #ffe9a8;position:relative;z-index:1;}';
  document.head.appendChild(st);

  if(info&&!info.getAttribute('data-hl')){
    info.setAttribute('data-hl','1');
  }
})();
