(function(){
  // Add-on for bread-rising-sky: lists which card divs exist on the page.
  // Needs <div id="wiringbox"></div> in index.html. Does nothing else.
  var box=document.getElementById('wiringbox');
  if(!box)return;
  var cards=[
    ['Loaf constellation','conbox','constellation.js'],
    ['Train horn','hornbox','train-horn.js'],
    ['Horn Doppler','dopplerbox','train-horn-doppler.js'],
    ['Scale ladder','scalebox','scale-ladder.js'],
    ['Moon over the loaf','moonbox','moon-phase-loaf.js'],
    ['Constellation on a staff','staffbox','constellation-staff.js'],
    ['Air hammer','hammerbox','air-hammer.js'],
    ['Bone bowl','bonebox','bone-bowl.js'],
    ['Civet','civetbox','civet.js']
  ];
  var h=document.createElement('p');h.className='stage';
  var ul=document.createElement('ul');
  var found=0;
  cards.forEach(function(c){
    var li=document.createElement('li');
    var ok=!!document.getElementById(c[1]);
    if(ok)found++;
    li.textContent=(ok?'found: ':'not wired yet: ')+c[0]+' (add <div id="'+c[1]+'"> and <script src="'+c[2]+'">)';
    li.style.color=ok?'#7bd88f':'#9a9ab0';
    li.style.fontSize='13px';
    ul.appendChild(li);
  });
  h.textContent='Wiring check: '+found+' of '+cards.length+' cards found on this page (check).';
  box.appendChild(h);
  box.appendChild(ul);
})();
