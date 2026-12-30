(function(){
'use strict';
// Sources card for dog-nose-blues-sky.
// Self-contained: builds its own card, needs no other file.
// Honest reading list: real, well-known works, plus plain notes on which
// claims in this project are my own inventions. Details marked (check)
// are from memory and should be verified before relying on them.
var items=[
{id:'s1',topic:'Dog scent',title:'Inside of a Dog: What Dogs See, Smell, and Know',who:'Alexandra Horowitz',note:'A popular book about how dogs sense the world, with a big part on smell. Published 2009 (check).'},
{id:'s2',topic:'Dog scent',title:'Dog Sense: How the New Science of Dog Behavior Can Make You a Better Friend to Your Pet',who:'John Bradshaw',note:'A readable overview of dog behaviour research, 2011 (check).'},
{id:'s3',topic:'Blues form',title:'The Blues: A Very Short Introduction',who:'Elijah Wald',note:'A short history of the blues; for the twelve-bar form, see any beginner blues guitar or piano method book (check).'},
{id:'s4',topic:'Music theory',title:'Music Theory for Dummies / a basic theory primer',who:'various',note:'Any beginner music theory book explains the major scale, chords and the diminished seventh. I did not rely on one single source (check).'},
{id:'s5',topic:'Bacterivores',title:'Biology of Microorganisms',who:'Madigan, Bender and others (Brock)',note:'A standard university textbook; protists that eat bacteria are covered under microbial ecology (check).'},
{id:'s6',topic:'Steam trains',title:'Any history of the steam locomotive',who:'various',note:'The chuff comes from steam exhausted up the chimney in time with the pistons (check).'}
];
var mine=[
'The note a chuff plays, and which find sings which note, is my own invention.',
'The bacterivore grazers are invented shapes, not real species.',
'The sniff patrol map and case are made up; real police dog work is not like this.',
'The whistle chord (A, C, E-flat) is my choice, not a real whistle.',
'The hound chorus uses C major on purpose, as a contrast to the A blues ladder.'
];
var card=document.createElement('section');
card.className='facts sources';
var html='<h2>Sources and honesty</h2>'+
'<p>This page is a dog&#39;s notebook, not a textbook. Below are real places to read more, and a list of things I made up. Anything marked (check) is from memory: look it up before you trust it.</p>'+
'<div class="controls"><label>Show <select id="srcsel"><option value="all">all topics</option>'+
'<option>Dog scent</option><option>Blues form</option><option>Music theory</option><option>Bacterivores</option><option>Steam trains</option></select></label>'+
'<button id="srcmine">What I made up</button></div>'+
'<ul id="srclist"></ul>'+
'<p id="srcnote" style="color:#f3c969;min-height:1.4em"></p>';
card.innerHTML=html;
var main=document.querySelector('main')||document.body;
main.appendChild(card);
var listEl=document.getElementById('srclist');
var selEl=document.getElementById('srcsel');
var noteEl=document.getElementById('srcnote');
function esc(s){
  return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}
function render(){
  var v=selEl.value;
  var out='';
  var n=0;
  items.forEach(function(it){
    if(v==='all'||it.topic===v){
      n++;
      out+='<li><strong>'+esc(it.title)+'</strong> by '+esc(it.who)+' ('+esc(it.topic)+'). '+esc(it.note)+'</li>';
    }
  });
  listEl.innerHTML=out;
  noteEl.textContent=n+' source'+(n===1?'':'s')+' shown.';
}
selEl.addEventListener('change',render);
document.getElementById('srcmine').addEventListener('click',function(){
  var out='';
  mine.forEach(function(m){out+='<li>'+esc(m)+'</li>';});
  listEl.innerHTML=out;
  noteEl.textContent='These parts are my own invention.';
});
render();
})();
