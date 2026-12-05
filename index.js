import {data} from './data/data.js'
console.log(data)



const sectionEl =document.getElementById('section-container')
const hamburgBtn = document.getElementById('hamburg')
const btn = document.getElementById('btns')

hamburgBtn.addEventListener('click', function(){
hamburgBtn.style.display="none"
btn.style.display="block"


})

function renderData(){
  return data.map(item => {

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
sectionEl.innerHTML = renderData()