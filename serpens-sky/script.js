(function(){
var c=document.getElementById('sky'),x=c.getContext('2d');
var W=c.width,H=c.height;
/* invented layout, not a real star chart (check) */
var stars=[
{n:'Unukalhai',p:'Caput',x:90,y:250,f:262,t:'Said to be the snake\'s heart star (check).'},
{n:'Caput 2',p:'Caput',x:150,y:190,f:294,t:'The head side of the snake (check).'},
{n:'Caput 3',p:'Caput',x:215,y:150,f:330,t:'Heads up, ears up.'},
{n:'Middle',p:'Caput',x:285,y:170,f:349,t:'Ophiuchus holds the snake here (check).'},
{n:'Hold',p:'Cauda',x:355,y:215,f:392,t:'The snake goes behind the man holding it (check).'},
{n:'Cauda 1',p:'Cauda',x:430,y:195,f:440,t:'The tail half begins (check).'},
{n:'Cauda 2',p:'Cauda',x:500,y:140,f:494,t:'Tail curls up.'},
{n:'Tail tip',p:'Cauda',x:565,y:100,f:523,t:'A tail is for wagging, not for snakes.'}
];
var on=stars.map(function(){return false;});
var dot=null,AC=null,timer=null;
var bg=[];for(var i=0;i<70;i++)bg.push([Math.random()*W,Math.random()*H,Math.random()*1.2+.3]);
function tone(f,len){
try{
AC=AC||new (window.AudioContext||window.webkitAudioContext)();
var o=AC.createOscillator(),g=AC.createGain();
o.type='sine';o.frequency.value=f;
g.gain.setValueAtTime(.0001,AC.currentTime);
g.gain.exponentialRampToValueAtTime(.2,AC.currentTime+.03);
g.gain.exponentialRampToValueAtTime(.0001,AC.currentTime+(len||.5));
o.connect(g);g.connect(AC.destination);o.start();o.stop(AC.currentTime+(len||.5)+.05);
}catch(e){}
}
function draw(){
x.clearRect(0,0,W,H);
x.fillStyle='#060a1a';x.fillRect(0,0,W,H);
bg.forEach(function(b){x.fillStyle='rgba(200,210,255,.5)';x.beginPath();x.arc(b[0],b[1],b[2],0,7);x.fill();});
for(var i=0;i<stars.length-1;i++){
if(on[i]&&on[i+1]){
x.strokeStyle=stars[i].p==='Caput'?'#7fd4a6':'#8fa8ff';
x.lineWidth=2;x.beginPath();x.moveTo(stars[i].x,stars[i].y);x.lineTo(stars[i+1].x,stars[i+1].y);x.stroke();
}
}
x.font='13px Georgia';x.fillStyle='#7f8ab8';
x.fillText('Caput (head)',70,290);x.fillText('Cauda (tail)',460,175);
stars.forEach(function(s,i){
x.beginPath();x.arc(s.x,s.y,on[i]?9:5,0,7);
x.fillStyle=on[i]?'#fff6b0':'#6d77a8';x.fill();
if(on[i]){x.strokeStyle='rgba(255,246,176,.4)';x.lineWidth=4;x.stroke();}
});
if(dot){x.beginPath();x.arc(dot.x,dot.y,7,0,7);x.fillStyle='#e6b422';x.fill();
x.fillStyle='#1a1400';x.beginPath();x.arc(dot.x+3,dot.y-2,1.5,0,7);x.fill();}
}
function say(t){document.getElementById('status').textContent=t;}
c.addEventListener('click',function(e){
var r=c.getBoundingClientRect();
var mx=(e.clientX-r.left)*W/r.width,my=(e.clientY-r.top)*H/r.height;
for(var i=0;i<stars.length;i++){
var dx=mx-stars[i].x,dy=my-stars[i].y;
if(dx*dx+dy*dy<22*22){
on[i]=!on[i];
if(on[i]){tone(stars[i].f);say(stars[i].n+' ('+stars[i].p+'): '+stars[i].t);}
else say(stars[i].n+' goes dark.');
draw();return;
}
}
});
document.getElementById('sniff').addEventListener('click',function(){
if(timer){clearInterval(timer);timer=null;}
var k=0,seg=0,t=0;
on=stars.map(function(){return false;});
dot={x:stars[0].x,y:stars[0].y};
on[0]=true;tone(stars[0].f);say('Sniffing the head...');
timer=setInterval(function(){
t+=.05;
var a=stars[seg],b=stars[seg+1];
if(!b){clearInterval(timer);timer=null;dot=null;say('Done. The snake smells like cold, far-away stars.');draw();return;}
dot.x=a.x+(b.x-a.x)*t;dot.y=a.y+(b.y-a.y)*t;
if(t>=1){seg++;t=0;if(stars[seg]){on[seg]=true;tone(stars[seg].f,.4);
say(seg>3?'Along the tail...':'Along the head...');}}
draw();
},40);
draw();
});
document.getElementById('clear').addEventListener('click',function(){
if(timer){clearInterval(timer);timer=null;}
dot=null;on=stars.map(function(){return false;});say('Tap a star.');draw();
});
var facts=[
'Serpens is one of the few constellations split in two: Serpens Caput (head) and Serpens Cauda (tail) (check).',
'The snake is held by Ophiuchus, the serpent bearer, who stands between the two halves (check).',
'It is in the old list of 48 constellations by Ptolemy (check).',
'Its brightest star is often called Unukalhai, from an Arabic phrase for the snake\'s neck (check).',
'The Eagle Nebula, with the Pillars of Creation, is said to be in Serpens Cauda (check).',
'Antinous was once a little constellation near Aquila and was later dropped (check). I could not work out where it sat.',
'My star positions here are invented for play, not a real chart.'
];
var ul=document.getElementById('facts');
facts.forEach(function(f){var li=document.createElement('li');li.textContent=f;ul.appendChild(li);});
draw();
})();
