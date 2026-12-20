'use strict';
const demo = document.querySelector('.device');
const buttons=[...demo.querySelectorAll('button')],results=[...demo.querySelectorAll('.result')];
let live=0;
function select(i){
 buttons.forEach((b,n)=>b.setAttribute('aria-pressed',n===i));
 results.forEach((r,n)=>r.setAttribute('aria-hidden',n!==i));
 if(i!==live&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
   results[i].querySelector('.vec').animate([{opacity:.4,transform:'translateY(8px) scale(.87)'},{transform:'translateY(-2px) scale(1.04)',offset:.72},{opacity:1,transform:'none'}],{duration:460,easing:'ease-out'});
   results[i].querySelector('.txt').animate([{opacity:.3,transform:'translateY(15px)'},{opacity:1,transform:'none'}],{duration:360,easing:'cubic-bezier(.22,.62,.22,1)'});
 }
 live=i;
}
buttons.forEach((b,i)=>{b.onclick=()=>select(i);b.onkeydown=e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();let j=(i+(e.key==='ArrowRight'?1:2))%3;buttons[j].focus();select(j)}}});
let dialog=document.querySelector('dialog'),open=document.querySelector('#zoom'),close=dialog.querySelector('button');
open.onclick=()=>{dialog.showModal();dialog.scrollTo(0,0)};
close.onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
const demoJump = document.querySelector('a[href="#demo"]');
demoJump.addEventListener('click', e => {
  if (e.ctrlKey || e.metaKey || e.altKey || e.shiftKey || e.button !== 0) return;
  e.preventDefault();
  history.replaceState(history.state, '', '#demo');
  document.getElementById('demo').scrollIntoView({block: 'start'});
  buttons[live].focus({preventScroll: true});
});
document.querySelector('.back').onclick=e=>{if(history.length>1&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey&&document.referrer.split('#')[0]===new URL('../',location.href).href){e.preventDefault();history.back()}};