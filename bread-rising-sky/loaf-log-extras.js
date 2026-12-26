(function(){
  // Add-on for loaf-log.html: export notebook as text + phone-width tweaks.
  // Include with <script src="loaf-log-extras.js"></script> after loaf-log.js.
  // Selectors are guesses (check): edit SELECTORS if the export finds no notes.
  var SELECTORS=['#notes li','#notebook li','#log li','#notes .note','#notebook .note','#log .entry','.note','.entry','.log-line'];
  var HOSTS=['#notes','#notebook','#log','.notebook','main','body'];

  function findHost(){
    for(var i=0;i<HOSTS.length;i++){
      var h=document.querySelector(HOSTS[i]);
      if(h)return h;
    }
    return document.body;
  }
  function collect(){
    var out=[],seen=[];
    for(var i=0;i<SELECTORS.length;i++){
      var list=document.querySelectorAll(SELECTORS[i]);
      for(var j=0;j<list.length;j++){
        var el=list[j];
        if(seen.indexOf(el)!==-1)continue;
        var txt=(el.textContent||'').replace(/\s+/g,' ').trim();
        if(txt){seen.push(el);out.push(txt);}
      }
      if(out.length)break;
    }
    return out;
  }

  var wrap=document.createElement('div');
  wrap.className='lle-wrap';
  var exp=document.createElement('button');exp.type='button';exp.textContent='Export as text';
  var cpy=document.createElement('button');cpy.type='button';cpy.textContent='Copy';
  var area=document.createElement('textarea');
  area.readOnly=true;area.rows=8;area.style.display='none';
  area.setAttribute('aria-label','Exported loaf log');
  var msg=document.createElement('p');msg.className='lle-msg';
  wrap.appendChild(exp);wrap.appendChild(cpy);wrap.appendChild(area);wrap.appendChild(msg);

  var host=findHost();
  if(host&&host.parentNode&&host!==document.body&&host!==document.querySelector('main')){
    host.parentNode.insertBefore(wrap,host.nextSibling);
  }else{
    host.appendChild(wrap);
  }

  exp.addEventListener('click',function(){
    var lines=collect();
    if(!lines.length){
      area.style.display='none';
      msg.textContent='No notes found yet (check the selectors in loaf-log-extras.js if you do have notes).';
      return;
    }
    var head='Loaf log, '+lines.length+' note'+(lines.length===1?'':'s')+'\n'+'-'.repeat(24)+'\n';
    area.value=head+lines.join('\n')+'\n';
    area.style.display='block';
    area.focus();area.select();
    msg.textContent='Exported '+lines.length+' line'+(lines.length===1?'':'s')+'. Select and copy it.';
  });
  cpy.addEventListener('click',function(){
    if(area.style.display==='none'){exp.click();}
    if(area.style.display==='none')return;
    area.focus();area.select();
    var done=false;
    try{
      if(navigator.clipboard&&navigator.clipboard.writeText){
        navigator.clipboard.writeText(area.value).then(function(){msg.textContent='Copied.';},function(){
          try{document.execCommand('copy');msg.textContent='Copied.';}catch(e){msg.textContent='Press Ctrl+C to copy.';}
        });
        done=true;
      }
    }catch(e){}
    if(!done){
      try{document.execCommand('copy');msg.textContent='Copied.';}catch(e){msg.textContent='Press Ctrl+C to copy.';}
    }
  });

  var st=document.createElement('style');
  st.textContent=
    '.lle-wrap{margin:12px 0;}'+
    '.lle-wrap button{margin:0 6px 6px 0;padding:6px 12px;cursor:pointer;}'+
    '.lle-wrap textarea{width:100%;box-sizing:border-box;margin-top:6px;font-family:monospace;}'+
    '.lle-msg{font-size:0.9em;opacity:0.8;margin:4px 0;}'+
    '@media (max-width:520px){'+
      '.lle-wrap button{padding:12px 16px;font-size:1em;}'+
      'body{overflow-wrap:anywhere;}'+
      'canvas,svg,img{max-width:100%;height:auto;}'+
      'input[type=range]{width:100%;}'+
    '}';
  document.head.appendChild(st);
})();
