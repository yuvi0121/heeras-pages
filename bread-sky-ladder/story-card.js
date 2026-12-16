(function(){
'use strict';
// Self-contained story + Acehnese-bread card. Appends itself under the facts section.
var host=document.querySelector('main');
if(!host){return;}
var sec=document.createElement('section');
sec.className='facts story';
sec.innerHTML=''
+'<h2>Story card: two loaves</h2>'
+'<p id="story-text"></p>'
+'<div class="controls">'
+'<button id="story-a">Philemon and Baucis</button>'
+'<button id="story-b">Ceres and the grain</button>'
+'<button id="story-c">Acehnese bread</button>'
+'</div>'
+'<p class="tiny">All of this is retold from memory and may be off (check).</p>';
host.appendChild(sec);
var txt=document.getElementById('story-text');
var stories={
 a:'An old couple, Philemon and Baucis, had very little, yet they shared their bread and wine with two strangers. The strangers were gods in disguise, and the couple were spared when a flood took the village (check). A dog at their door would have smelled the loaf long before anyone sat down. Painters like Rubens showed this scene as a warm landscape of lamplight and plain food (check).',
 b:'Ceres was the Roman goddess of grain, and her name is thought to be the root of the word cereal (check). When her daughter Proserpina was taken to the underworld, the story says the fields went barren until she was found again (check). So a loaf of bread can be a small story about seasons.',
 c:'Aceh is a region at the northern tip of Sumatra in Indonesia. Its food uses lots of spices, and one famous dish is mie Aceh, spicy noodles (check). Rice is the main staple there, with flatbreads like roti canai also eaten, a dish that came with Indian influence (check). A dog nose at the stall would smell cumin, garlic, and cardamom before the bread (check).'
};
function show(k){txt.textContent=stories[k];}
document.getElementById('story-a').onclick=function(){show('a');};
document.getElementById('story-b').onclick=function(){show('b');};
document.getElementById('story-c').onclick=function(){show('c');};
show('a');
})();
