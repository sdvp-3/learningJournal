import {data} from './data/data.js'
console.log(data)



const sectionEl =document.getElementById('section-container')
const hamburgBtn = document.getElementById('hamburg')
const btn = document.getElementById('btns');
const moreBtn =document.getElementById('view-more-btn');
let showCount =0;
const bitchSize =4;


hamburgBtn.addEventListener('click', function(){
hamburgBtn.style.display="none"
btn.style.display="block"


})



function renderData(items){
  return items.map(item => {

  const {id,name,image,title,dat} =item
const today = new Date(dat);
const fullDate =` ${today.getFullYear()}/${today.getMonth()+1}/${today.getDate()}`
  return `
  <section class="section"    data-id="${id}">
<img class="pic" src="${image}">
<div class="descript">
<strong>${name}  </strong>
<p class="data-text">Date: ${fullDate}</p>

<p>${title}</p>

</div>
  </section>
  
  `
  }).join('')
}
function showMore() {
  const nextItems = data.slice(showCount, showCount + bitchSize);

  moreBtn.insertAdjacentHTML('beforebegin', renderData(nextItems));
  showCount += nextItems.length;

  if (showCount >= data.length) {
    moreBtn.hidden = true;
  } else{
    moreBtn.hidden=false
   
  }
}

moreBtn.addEventListener('click', showMore);
showMore();