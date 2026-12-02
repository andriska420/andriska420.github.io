'use strict';
const randomBetween = (a,b) => a + Math.random()*(b-a);
const stars = document.querySelector('.stars');
const patterns = ['flash-a','flash-b','flash-c','flash-d'];
for (let n=0;n<27;n++) {
  const star=document.createElement('i');
  star.className='star '+patterns[Math.floor(Math.random()*patterns.length)];
  const size=Math.random()<.12?5:Math.random()<.38?4:3;
  Object.assign(star.style,{left:randomBetween(.5,99.5).toFixed(2)+'%',top:randomBetween(.5,99.5).toFixed(2)+'%',width:size+'px',height:size+'px',animationDelay:randomBetween(-84,0).toFixed(2)+'s',animationDuration:randomBetween(52,84).toFixed(2)+'s'});
  stars.append(star);
}
const formations=[
  ['angle-brackets',[[60,8],[42,22],[24,36],[6,50],[24,64],[42,78],[60,92],[160,8],[178,22],[196,36],[214,50],[196,64],[178,78],[160,92]],{left:'7%',top:'16%',transform:'rotate(-4deg)'}],
  ['asterisk',[[85,52],[68,52],[51,52],[102,52],[119,52],[73,40],[61,28],[97,40],[109,28],[73,64],[61,76],[97,64],[109,76]],{left:'12%',top:'40%',transform:'rotate(0deg)'}]
];
for(const [name,points,style] of formations){
  const formation=document.createElement('div');formation.className='constellation '+name;Object.assign(formation.style,style);
  for(const [x,y] of points){const p=document.createElement('i');p.className='constellation-star';p.style.left=x+'px';p.style.top=y+'px';formation.append(p);}
  document.querySelector('.sky').append(formation);
}
let frame=0;const projects=document.getElementById('projects');const sky=document.querySelector('.sky-ambient');
function updateOpacity(){frame=0;const top=projects.getBoundingClientRect().top+window.scrollY;const start=top-window.innerHeight*.45;const distance=Math.max(window.innerHeight*.45,360);const progress=Math.min(1,Math.max(0,(window.scrollY-start)/distance));sky.style.opacity=String(1-progress*.94);}
function requestUpdate(){if(!frame)frame=requestAnimationFrame(updateOpacity);}
updateOpacity();window.addEventListener('scroll',requestUpdate,{passive:true});window.addEventListener('resize',requestUpdate);
const tabs=Array.from(document.querySelectorAll('.project-screenshot-tabs [role="tab"]'));
function select(index,focus){tabs.forEach((tab,i)=>{tab.setAttribute('aria-selected',String(index===i));tab.tabIndex=i===index?0:-1;document.getElementById(tab.getAttribute('aria-controls')).hidden=i!==index;});if(focus)tabs[index].focus();}
tabs.forEach((tab,i)=>{tab.addEventListener('click',()=>select(i,false));tab.addEventListener('keydown',e=>{let next=i;if(e.key==='ArrowRight')next=(i+1)%tabs.length;else if(e.key==='ArrowLeft')next=(i-1+tabs.length)%tabs.length;else if(e.key==='Home')next=0;else if(e.key==='End')next=tabs.length-1;else return;e.preventDefault();select(next,true);});});
document.getElementById('year').textContent=String(new Date().getFullYear());
