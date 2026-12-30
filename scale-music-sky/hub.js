(function(){
  var doors=document.querySelectorAll('.door');
  var choice=document.getElementById('choice');
  var btn=document.getElementById('surprise');
  var timer=null;
  function nameOf(d){
    var s=d.querySelector('strong');
    return s?s.textContent:'a door';
  }
  btn.addEventListener('click',function(){
    var n=Math.floor(Math.random()*doors.length);
    var total=doors.length*2+Math.floor(Math.random()*doors.length);
    var step=0,k=0;
    choice.textContent='sniffing...';
    if(timer)clearInterval(timer);
    timer=setInterval(function(){
      for(var i=0;i<doors.length;i++)doors[i].classList.remove('glow');
      k=(n+step)%doors.length;
      doors[k].classList.add('glow');
      step++;
      if(step>total){
        clearInterval(timer);timer=null;
        var a=doors[k].querySelector('a');
        choice.textContent='Heera picks: '+nameOf(doors[k])+' (tap it)';
        if(a&&a.focus)a.focus();
      }
    },150);
  });
})();
