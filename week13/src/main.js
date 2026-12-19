import './style.css'

document.querySelector('#app').innerHTML = `
<h1 class="heading">カウンター</h1>
<p id="count">0</p>
<div class="counter-wrapper">
  <button class="count-btn" id="decrementBtn">－</button>
  <button class="count-btn" id="incrementBtn">＋</button>
  <button id="reset">リセット</button>
</div>
`

const countEl = document.querySelector('#count');
const incrementBtn = document.querySelector('#incrementBtn');
const decrementBtn = document.querySelector('#decrementBtn');
const reset = document.querySelector('#reset');
let count = Number(localStorage.getItem('count')) || 0;

countEl.textContent = count;
const countColorChange = () => {
  if(count > 0) {
    countEl.style.color = "#282f69";
  } else if(count === 0) {
    countEl.style.color = "#303030";
  } else {
    countEl.style.color = "#692828";
  }
};
countColorChange();

incrementBtn.addEventListener('click', () => {
  count += 1;
  countEl.textContent = count;
  countColorChange();
  localStorage.setItem('count', count);
});
decrementBtn.addEventListener('click', () => {
  count -= 1;
  countEl.textContent = count;
  countColorChange();
  localStorage.setItem('count', count);
});
reset.addEventListener('click', () => {
  count = 0;
  countEl.textContent = count;
  countColorChange();
  localStorage.setItem('count', count);
});