(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})(),document.querySelector(`#app`).innerHTML=`
<h1 class="heading">カウンター</h1>
<p id="count">0</p>
<div class="counter-wrapper">
  <button class="count-btn" id="decrementBtn">－</button>
  <button class="count-btn" id="incrementBtn">＋</button>
  <button id="reset">リセット</button>
</div>
`;var e=document.querySelector(`#count`),t=document.querySelector(`#incrementBtn`),n=document.querySelector(`#decrementBtn`),r=document.querySelector(`#reset`),i=Number(localStorage.getItem(`count`))||0;e.textContent=i;var a=()=>{i>0?e.style.color=`#282f69`:i===0?e.style.color=`#303030`:e.style.color=`#692828`};a(),t.addEventListener(`click`,()=>{i+=1,e.textContent=i,a(),localStorage.setItem(`count`,i)}),n.addEventListener(`click`,()=>{--i,e.textContent=i,a(),localStorage.setItem(`count`,i)}),r.addEventListener(`click`,()=>{i=0,e.textContent=i,a(),localStorage.setItem(`count`,i)});