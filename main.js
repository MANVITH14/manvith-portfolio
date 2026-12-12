const nav=document.querySelector('nav'),menu=document.querySelector('.menu')
function toggle(open){nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',open);menu.textContent=open?'×':'☰'}
menu.onclick=()=>toggle(!nav.classList.contains('open'))
nav.onclick=()=>toggle(false)
document.querySelector('footer div').replaceWith(document.querySelector('.social').cloneNode(true))
const sections=[...document.querySelectorAll('section')]
function highlight(){
 const current=innerHeight+scrollY>=document.documentElement.scrollHeight-3?sections.at(-1):sections.filter(s=>s.getBoundingClientRect().top<innerHeight*.38).pop()
 nav.querySelectorAll('a').forEach(a=>a.classList.toggle('active',a.hash==='#'+current?.id))
}
addEventListener('scroll',highlight);highlight()
const data=[
['Crop Price Prediction System','Python · Flask · Random Forest','Farmers can compare monthly price forecasts for coconut, arecanut, and pepper across all 30 districts of Karnataka. I trained a Random Forest regressor on historical prices and built a responsive Flask app with interactive trend graphs, daily data updates, and automatic retraining.','#72edd0','<path d="M86 132V98m28 34V80m28 52v-22m28 22V83m28 49V72m28 60V54"/><path d="M78 83l37-24 28 26 79-55m-21 1 21-1-5 19"/>'],
['AI-Based Missing Person Finder','Computer vision · Machine learning','I built a computer vision system to help narrow the search for missing people. It combines facial analysis with estimated age and gender to filter potential matches for review.','#c093ff','<path d="M90 64V30h34m62 0h34v34m0 43v30h-34m-62 0H90v-30"/><ellipse cx="155" cy="79" rx="36" ry="45"/><path d="M119 75l36 14 36-14m-57 40 21-26 21 26m-42-70 21 44 21-44M100 75h110"/>'],
['Student Attendance Tracking System','Python · Tkinter','I created a desktop app for recording, updating, and managing attendance. The graphical interface makes it easier to correct entries and keep student records accurate.','#ffac86','<rect x="96" y="31" width="128" height="104" rx="14"/><path d="M96 59h128m-95-38v20m62-20v20m-55 54 16 16 31-32"/>']]
const dialog=document.querySelector('dialog')
data.forEach(([title,tech,desc,color,icon],i)=>{
 const card=document.createElement('button')
 card.innerHTML='<svg viewBox="0 0 310 164" style="color:'+color+';background:radial-gradient('+color+'33,transparent)">'+icon+'</svg><h3>'+title+'</h3>'+tech+'<span>View project ↗</span>'
 card.onclick=()=>{
 dialog.querySelector('div').innerHTML='<h2>'+title+'</h2><span>'+tech+'</span><p>'+desc+'</p>'+(i===0?'<a class="btn primary" target="_blank" rel="noopener" href="https://github.com/MANVITH14/Crop-Price-Prediction">View on GitHub ↗</a>':'<a class="btn primary" href="mailto:manvithmanu225@gmail.com?subject='+encodeURIComponent(title)+'">Ask about this project ↗</a>')
 dialog.showModal()
 }
 document.querySelector('#cards').append(card)
})
dialog.querySelector('button').onclick=()=>dialog.close()
dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
