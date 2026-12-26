(function(){
  // Card list is embedded so this page also works when opened with no server.
  // Keep it in step with cards.json (hand-typed, not generated).
  var CARDS=[
    {title:'Loaf constellation',div:'conbox',script:'constellation.js'},
    {title:'Train horn',div:'hornbox',script:'train-horn.js'},
    {title:'Horn Doppler',div:'dopplerbox',script:'train-horn-doppler.js'},
    {title:'Scale ladder',div:'scalebox',script:'scale-ladder.js'},
    {title:'Moon over the loaf',div:'moonbox',script:'moon-phase-loaf.js'},
    {title:'Constellation on a staff',div:'staffbox',script:'constellation-staff.js'},
    {title:'Air hammer',div:'hammerbox',script:'air-hammer.js'},
    {title:'Bone bowl',div:'bonebox',script:'bone-bowl.js'},
    {title:'Civet',div:'civetbox',script:'civet.js'}
  ];
  var src=document.getElementById('src');
  var list=document.getElementById('list');
  var summary=document.getElementById('summary');
  var fix=document.getElementById('fix');
  var go=document.getElementById('go');
  var demo=document.getElementById('demo');
  var copy=document.getElementById('copy');

  function has(text,pattern){return text.indexOf(pattern)!==-1;}

  function check(){
    var text=src.value;
    list.innerHTML='';
    var lines=[];
    var wired=0;
    CARDS.forEach(function(c){
      var hasDiv=has(text,'id="'+c.div+'"')||has(text,"id='"+c.div+"'");
      var hasScript=has(text,c.script);
      var li=document.createElement('li');
      var ok=hasDiv&&hasScript;
      li.className=ok?'ok':'no';
      var status;
      if(ok){status='wired in';wired++;}
      else if(hasDiv&&!hasScript){status='div found, script tag missing';}
      else if(!hasDiv&&hasScript){status='script tag found, div missing';}
      else{status='not wired yet';}
      li.textContent=c.title+': '+status;
      var sm=document.createElement('small');
      sm.textContent='div id '+c.div+' / '+c.script;
      li.appendChild(sm);
      list.appendChild(li);
      if(!hasDiv){
        lines.push('<section class="meters">');
        lines.push('  <h2>'+c.title+'</h2>');
        lines.push('  <div id="'+c.div+'"></div>');
        lines.push('</section>');
      }
      if(!hasScript){
        lines.push('<script src="'+c.script+'"><\/script>');
      }
      if(!hasDiv||!hasScript)lines.push('');
    });
    if(!text.trim()){
      summary.textContent='Paste your index.html above first.';
    }else{
      summary.textContent=wired+' of '+CARDS.length+' cards are wired in.';
    }
    fix.value=text.trim()?lines.join('\n'):'';
  }

  go.addEventListener('click',check);
  demo.addEventListener('click',function(){
    src.value='<div id="conbox"></div>\n<script src="constellation.js"><\/script>\n<div id="moonbox"></div>';
    check();
  });
  copy.addEventListener('click',function(){
    fix.select();
    try{document.execCommand('copy');copy.textContent='Copied';}
    catch(e){copy.textContent='Select and copy by hand';}
    setTimeout(function(){copy.textContent='Copy these lines';},1600);
  });
})();
