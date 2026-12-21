(function(){
// Chords: frets for strings low E..high e. -1 = muted, 0 = open.
var CHORDS=[
{n:'C',f:[-1,3,2,0,1,0]},
{n:'D',f:[-1,-1,0,2,3,2]},
{n:'Dm',f:[-1,-1,0,2,3,1]},
{n:'Em',f:[0,2,2,0,0,0]},
{n:'E',f:[0,2,2,1,0,0]},
{n:'F',f:[1,3,3,2,1,1]},
{n:'G',f:[3,2,0,0,0,3]},
{n:'A',f:[-1,0,2,2,2,0]},
{n:'Am',f:[-1,0,2,2,1,0]},
{n:'G7',f:[3,2,0,0,0,1]}
];
var GUITAR=[82.41,110.00,146.83,196.00,246.94,329.63];
var UKE=[392.00,261.63,329.63,440.00];
var UKESHAPES={C:[0,0,0,3],D:[2,2,2,0],Dm:[2,2,1,0],Em:[0,4,3,2],E:[4,4,4,2],F:[2,0,1,0],G:[0,2,3,2],A:[2,1,0,0],Am:[2,0,0,0],G7:[0,2,1,2]};
var NAMES=['C','C#','D','D#','E','F','F#','G','G#','A','A#','B'];

var sky=document.getElementById('sky'),sc=sky.getContext('2d');
var neck=document.getElementById('neck'),nc=neck.getContext('2d');
// loopMode: 'off' | 'repeat' (forever) | 'alfine' (once, then stop at fine bar)
var sel=-1,prog=[],ctx=null,timer=null,playing=-1,playPos=-1,capo=0,uke=false,lefty=false,strumMs=40,loopMode='off',fineBar=0;
var pos=CHORDS.map(function(c,i){var col=i%5,row=Math.floor(i/5);return{x:60+col*130,y:60+row*80+(col%2?14:-8)}});

function audio(){if(!ctx){var A=window.AudioContext||window.webkitAudioContext;if(A)ctx=new A();}return ctx;}
function shape(i){return uke?UKESHAPES[CHORDS[i].n]:CHORDS[i].f;}
function opens(){return uke?UKE:GUITAR;}
function sound(i){
 var a=audio();if(!a)return;
 var t=a.currentTime,sh=shape(i),op=opens(),k=0;
 sh.forEach(function(f,s){
  if(f<0)return;
  var h=op[s]*Math.pow(2,(f+capo)/12);
  var o=a.createOscillator(),g=a.createGain();
  o.type='triangle';o.frequency.value=h;
  var st=t+k*(strumMs/1000);k++;
  g.gain.setValueAtTime(0.0001,st);
  g.gain.exponentialRampToValueAtTime(0.13,st+0.02);
  g.gain.exponentialRampToValueAtTime(0.0001,st+1.2);
  o.connect(g);g.connect(a.destination);
  o.start(st);o.stop(st+1.25);
 });
}

function soundingName(i){
 var n=CHORDS[i].n,root=n.charAt(0),rest=n.slice(1);
 var at=NAMES.indexOf(root);
 if(at<0)return n;
 return NAMES[(at+capo)%12]+rest;
}

function drawSky(){
 sc.clearRect(0,0,640,200);
 for(var k=0;k<40;k++){sc.fillStyle='rgba(255,255,255,0.25)';sc.fillRect((k*97)%640,(k*53)%200,1.5,1.5);}
 sc.strokeStyle='rgba(255,216,107,0.5)';sc.lineWidth=2;
 prog.forEach(function(ci,j){
  if(j>0){var a=pos[prog[j-1]],b=pos[ci];sc.beginPath();sc.moveTo(a.x,a.y);sc.lineTo(b.x,b.y);sc.stroke();}
 });
 CHORDS.forEach(function(c,i){
  var p=pos[i],on=(i===sel||i===playing);
  sc.beginPath();sc.arc(p.x,p.y,on?20:15,0,7);
  sc.fillStyle=on?'#ffd86b':'#7f8ad6';sc.fill();
  sc.fillStyle='#0b1026';sc.font='bold 14px sans-serif';sc.textAlign='center';
  sc.fillText(c.n,p.x,p.y+5);
 });
}

function drawNeck(i){
 nc.clearRect(0,0,260,250);
 if(i<0)return;
 var sh=shape(i),n=sh.length,x0=40,y0=40,fh=36,gap=(n===6)?29:48;
 var minF=99;sh.forEach(function(f){if(f>0&&f<minF)minF=f;});
 var base=(minF>3)?minF:1;
 function X(s){return lefty?x0+(n-1-s)*gap:x0+s*gap;}
 nc.strokeStyle='#b9c2ee';nc.lineWidth=1.5;
 for(var s=0;s<n;s++){nc.beginPath();nc.moveTo(X(s),y0);nc.lineTo(X(s),y0+fh*5);nc.stroke();}
 for(var r=0;r<=5;r++){nc.lineWidth=(r===0&&base===1&&capo===0)?5:1.5;nc.beginPath();nc.moveTo(x0,y0+r*fh);nc.lineTo(x0+(n-1)*gap,y0+r*fh);nc.stroke();}
 nc.font='14px sans-serif';nc.textAlign='center';
 sh.forEach(function(f,s){
  var x=X(s);
  if(f===-1){nc.fillStyle='#ff9a76';nc.fillText('X',x,y0-12);}
  else if(f===0){nc.fillStyle='#b9c2ee';nc.fillText('O',x,y0-12);}
  else{nc.beginPath();nc.arc(x,y0+(f-base)*fh+fh/2,10,0,7);nc.fillStyle='#ffd86b';nc.fill();}
 });
 nc.fillStyle='#b9c2ee';
 if(base>1){nc.textAlign=lefty?'right':'left';nc.fillText(base+'fr',lefty?x0-12:x0+(n-1)*gap+12,y0+fh/2+4);}
 nc.textAlign='left';
 if(capo>0)nc.fillText('capo '+capo+' (shape shown is from the capo)',8,y0+fh*5+24);
}

function label(i){
 var s=CHORDS[i].n+' chord';
 if(capo>0)s+=' shape, capo '+capo;
 if(uke)s+=' (ukulele)';
 return s;
}
function showSounding(i){
 var el=document.getElementById('sounding');
 if(i<0){el.textContent='';return;}
 el.textContent=capo>0?('Sounds as: '+soundingName(i)):'Sounds as: '+CHORDS[i].n;
}
function select(i){
 sel=i;
 document.getElementById('chord-name').textContent=label(i);
 showSounding(i);
 drawNeck(i);drawSky();sound(i);
}

sky.addEventListener('click',function(e){
 var r=sky.getBoundingClientRect(),k=sky.width/r.width;
 var x=(e.clientX-r.left)*k,y=(e.clientY-r.top)*k;
 for(var i=0;i<CHORDS.length;i++){
  var dx=x-pos[i].x,dy=y-pos[i].y;
  if(dx*dx+dy*dy<26*26){select(i);return;}
 }
});

function idx(n){for(var i=0;i<CHORDS.length;i++)if(CHORDS[i].n===n)return i;return 0;}

function clampFine(){
 if(!prog.length){fineBar=0;return;}
 if(fineBar<1||fineBar>prog.length)fineBar=prog.length;
}
function showProg(){
 var el=document.getElementById('prog');
 el.innerHTML='';
 if(!prog.length){el.textContent='Nothing yet. Tap a star, then press Add.';return;}
 clampFine();
 prog.forEach(function(ci,j){
  var s=document.createElement('span');
  var cls='bar'+(j===playPos?' on':'');
  if(loopMode==='alfine'&&j===fineBar-1)cls+=' finemark';
  s.className=cls;
  s.textContent=(j+1)+' '+CHORDS[ci].n+((loopMode==='alfine'&&j===fineBar-1)?' (fine)':'');
  el.appendChild(s);
 });
 var tail=document.createElement('span');
 tail.className='bar fine';
 if(loopMode==='repeat')tail.textContent='D.C. (back to the top, again and again)';
 else if(loopMode==='alfine')tail.textContent='D.C. al Fine (once, then stop at bar '+fineBar+')';
 else tail.textContent='fine';
 el.appendChild(tail);
 var fv=document.getElementById('fine-val');
 if(fv)fv.textContent=fineBar||'-';
}
document.getElementById('add').onclick=function(){
 if(sel<0){document.getElementById('prog').textContent='Tap a star first.';return;}
 if(prog.length<12){prog.push(sel);if(loopMode!=='alfine'||fineBar===0||fineBar===prog.length-1)fineBar=prog.length;}
 showProg();drawSky();
};
function stopPlay(){if(timer){clearTimeout(timer);timer=null;}playing=-1;playPos=-1;}
document.getElementById('clear').onclick=function(){
 stopPlay();prog=[];fineBar=0;showProg();drawSky();
};
document.getElementById('twelve').onclick=function(){
 var t=['C','C','C','C','F','F','C','C','G','F','C','G'];
 stopPlay();prog=t.map(idx);fineBar=prog.length;showProg();drawSky();
};
document.getElementById('play').onclick=function(){
 if(timer){stopPlay();showProg();drawSky();return;}
 if(!prog.length)return;
 clampFine();
 var j=0,pass=1;
 (function step(){
  var last=(loopMode==='alfine'&&pass>=2)?fineBar:prog.length;
  if(j>=last){
   if(loopMode==='repeat'){j=0;}
   else if(loopMode==='alfine'&&pass===1){j=0;pass=2;last=fineBar;}
   else{timer=null;playing=-1;playPos=-1;showProg();drawSky();return;}
  }
  playing=prog[j];playPos=j;
  drawNeck(playing);showSounding(playing);
  document.getElementById('chord-name').textContent=label(playing);
  showProg();drawSky();sound(playing);j++;
  timer=setTimeout(step,+document.getElementById('speed').value);
 })();
};
document.getElementById('loop').onclick=function(){
 if(loopMode==='off')loopMode='repeat';
 else if(loopMode==='repeat')loopMode='alfine';
 else loopMode='off';
 var txt={off:'off',repeat:'repeat forever',alfine:'al Fine (once)'};
 this.textContent='Da capo: '+txt[loopMode];
 document.getElementById('finewrap').style.display=(loopMode==='alfine')?'block':'none';
 showProg();
};
document.getElementById('fine-down').onclick=function(){
 if(prog.length&&fineBar>1){fineBar--;showProg();}
};
document.getElementById('fine-up').onclick=function(){
 if(prog.length&&fineBar<prog.length){fineBar++;showProg();}
};
document.getElementById('capo').oninput=function(){
 capo=+this.value;
 document.getElementById('capo-val').textContent=capo;
 if(sel>=0){document.getElementById('chord-name').textContent=label(sel);showSounding(sel);drawNeck(sel);}
};
document.getElementById('strum').oninput=function(){
 strumMs=+this.value;
 document.getElementById('strum-val').textContent=strumMs;
};
document.getElementById('flip').onclick=function(){
 lefty=!lefty;
 this.textContent='Left-handed flip: '+(lefty?'on':'off');
 if(sel>=0)drawNeck(sel);
};
document.getElementById('uke').onclick=function(){
 uke=!uke;
 this.textContent=uke?'Switch to guitar':'Switch to ukulele';
 document.getElementById('instr').textContent=uke?'Ukulele':'Guitar';
 if(sel>=0){document.getElementById('chord-name').textContent=label(sel);drawNeck(sel);}
};

var FACTS=[
'A chord chart shows where fingers go on the neck: a dot is a finger, O is open, X is muted. (check)',
'C, F and G are often called the three chords of the key of C; Am, Dm and Em are minor chords in the same key. (check)',
'G7 differs from G by moving one finger, which makes it want to resolve to C. (check)',
'The F shape here is a barre chord: one finger presses all strings at fret 1. (check)',
'A capo clamps across the neck and raises every string by the same number of semitones, so the same shapes sound higher. (check)',
'The sounding chord name is the shape name moved up by the capo fret, in semitones. (check)',
'The twelve-bar preset follows the common pattern of four bars of I, two of IV, two of I, then V IV I V. (check)',
'Da capo is Italian for "from the head": go back to the start. (check)',
'Al Fine means "to the end": in written music, D.C. al Fine says go back to the head and play until the bar marked Fine, then stop. (check)',
'In this toy the fine bar is whichever bar you choose with the - and + buttons; the first pass plays everything, the second stops there. (check)',
'The ukulele shapes and tuning (G C E A) are from memory and may be a little off. (check)',
'The E and A shapes are from memory too. (check)',
'The note frequencies in this toy are computed from open strings and may be a little off. (check)',
'The left-handed flip just mirrors the diagram; a left-handed player usually restrings or plays the neck the other way round. (check)'
];
var ul=document.getElementById('facts');
FACTS.forEach(function(t){var li=document.createElement('li');li.textContent=t;ul.appendChild(li);});

showProg();drawSky();drawNeck(-1);
})();
