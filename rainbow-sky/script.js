(function(){
var cv=document.getElementById('sky'),ctx=cv.getContext('2d');
var status=document.getElementById('status');
var W=cv.width,H=cv.height;
var colors=['#ff4d4d','#ff9a3c','#ffe14d','#4dd96a','#4da6ff','#5a5ae0','#b04de0'];
var names=['Red','Orange','Yellow','Green','Blue','Indigo','Violet'];
var freqs=[261.63,293.66,329.63,392.0,440.0,523.25,587.33];
var lit=[false,false,false,false,false,false,false];
var crumb=false, ac=null, rain=0.3, sweeping=false;
var stars=[];
var cx=W/2, cy=H-30, R=210;
for(var i=0;i<7;i++){
 var a=Math.PI*(1-i/6)*0.86+Math.PI*0.07;
 stars.push({x:cx+Math.cos(a)*(R+0)*-1*-1*1,y:cy-Math.sin(a)*R*0.9,a:a});
}
for(i=0;i<7;i++){var a2=Math.PI-(Math.PI*0.07+i*(Math.PI*0.86/6));stars[i].x=cx+Math.cos(a2)*R;stars[i].y=cy-Math.sin(a2)*R*0.9;}
var moon={x:W-90,y:60,r:26};
var crumbPos={x:W-140,y:95,r:9};
var drops=[];for(i=0;i<70;i++)drops.push({x:Math.random()*W,y:Math.random()*H,v:2+Math.random()*3});
function audio(){if(!ac){var C=window.AudioContext||window.webkitAudioContext;if(C)ac=new C();}return ac;}
function tone(f,len,type){var c=audio();if(!c)return;var o=c.createOscillator(),g=c.createGain();o.type=type||'sine';o.frequency.value=f;g.gain.setValueAtTime(0.0001,c.currentTime);g.gain.exponentialRampToValueAtTime(0.25,c.currentTime+0.02);g.gain.exponentialRampToValueAtTime(0.0001,c.currentTime+len);o.connect(g);g.connect(c.destination);o.start();o.stop(c.currentTime+len+0.05);}
function light(i){lit[i]=true;tone(freqs[i],0.6);status.textContent=names[i]+' star: '+Math.round(freqs[i])+' Hz-ish (check)';}
function draw(t){
 ctx.clearRect(0,0,W,H);
 var g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#070b1e');g.addColorStop(1,'#1b2250');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 for(var s=0;s<40;s++){var sx=(s*97)%W,sy=(s*53)%(H-80);ctx.fillStyle='rgba(255,255,255,'+(0.3+0.3*Math.sin(t/700+s))+')';ctx.fillRect(sx,sy,2,2);}
 ctx.fillStyle='#f4f1d8';ctx.beginPath();ctx.arc(moon.x,moon.y,moon.r,0,7);ctx.fill();
 ctx.fillStyle='#d8d4b0';ctx.beginPath();ctx.arc(moon.x-8,moon.y-4,5,0,7);ctx.fill();ctx.beginPath();ctx.arc(moon.x+8,moon.y+8,3,0,7);ctx.fill();
 var cr=crumbPos;ctx.fillStyle=crumb?'#ffd27a':'#8a6a3a';ctx.beginPath();ctx.arc(cr.x,cr.y,crumb?cr.r+3:cr.r,0,7);ctx.fill();
 ctx.lineWidth=2;
 for(i=0;i<6;i++){if(lit[i]&&lit[i+1]){ctx.strokeStyle=colors[i];ctx.beginPath();ctx.moveTo(stars[i].x,stars[i].y);ctx.lineTo(stars[i+1].x,stars[i+1].y);ctx.stroke();}}
 for(i=0;i<7;i++){
  var s2=stars[i];
  if(lit[i]){ctx.shadowColor=colors[i];ctx.shadowBlur=18;}
  ctx.fillStyle=lit[i]?colors[i]:'#2a3262';
  ctx.beginPath();ctx.arc(s2.x,s2.y,lit[i]?13:9,0,7);ctx.fill();ctx.shadowBlur=0;
  ctx.fillStyle='#cfd6ff';ctx.font='11px sans-serif';ctx.textAlign='center';ctx.fillText(names[i],s2.x,s2.y+26);
 }
 ctx.strokeStyle='rgba(180,200,255,'+(0.15+rain*0.5)+')';ctx.lineWidth=1;
 var n=Math.floor(drops.length*rain);
 for(i=0;i<n;i++){var d=drops[i];d.y+=d.v;d.x-=0.5;if(d.y>H){d.y=-5;d.x=Math.random()*W;}ctx.beginPath();ctx.moveTo(d.x,d.y);ctx.lineTo(d.x-1,d.y+8);ctx.stroke();}
 requestAnimationFrame(draw);
}
function pos(e){var r=cv.getBoundingClientRect();var p=e.touches?e.touches[0]:e;return{x:(p.clientX-r.left)*W/r.width,y:(p.clientY-r.top)*H/r.height};}
cv.addEventListener('click',function(e){
 var p=pos(e);
 var dc=Math.hypot(p.x-crumbPos.x,p.y-crumbPos.y);
 if(dc<18){crumb=!crumb;tone(196,0.4,'triangle');status.textContent=crumb?'A bread crumb! Dogs love bread. (check)':'Crumb gone.';return;}
 for(var i=0;i<7;i++){if(Math.hypot(p.x-stars[i].x,p.y-stars[i].y)<22){if(lit[i]){lit[i]=false;status.textContent=names[i]+' dimmed.';}else light(i);return;}}
});
document.getElementById('clear').onclick=function(){lit=[false,false,false,false,false,false,false];crumb=false;sweeping=false;status.textContent='Lights out.';};
document.getElementById('rain').oninput=function(){rain=this.value/100;};
document.getElementById('sweep').onclick=function(){
 if(sweeping)return;sweeping=true;lit=[false,false,false,false,false,false,false];
 var i=0;(function step(){if(!sweeping)return;if(i<7){light(i);i++;setTimeout(step,380);}else{sweeping=false;status.textContent='A whole rainbow. (check the order)';}})();
};
requestAnimationFrame(draw);
})();
