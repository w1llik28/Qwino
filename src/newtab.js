const form=document.querySelector('#search'),input=document.querySelector('#query');
form.addEventListener('submit',async e=>{e.preventDefault();const q=input.value.trim();if(!q)return;await window.jarvis.search(q)});
document.querySelectorAll('[data-url]').forEach(button=>button.addEventListener('click',()=>window.jarvis.search(button.dataset.url)));
document.querySelector('#ask').addEventListener('click',()=>window.jarvis.search('https://duckduckgo.com/'));
const mark=document.querySelector('.mark');
matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change',e=>document.body.classList.toggle('dark',e.matches));
document.addEventListener('pointermove',e=>{const r=mark.getBoundingClientRect();const x=(e.clientX-r.left-r.width/2)/r.width,y=(e.clientY-r.top-r.height/2)/r.height;mark.style.transform=`translate3d(${Math.max(-3,Math.min(3,x*5))}px,${Math.max(-3,Math.min(3,y*5))}px,0) rotateX(${-y*2}deg) rotateY(${x*2}deg)`},{passive:true});
document.addEventListener('pointerleave',()=>mark.style.transform='');
