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
['Crop Price Prediction System','Python · Flask · Random Forest','Farmers can compare monthly price forecasts for coconut, arecanut, and pepper across all 30 districts of Karnataka. I trained a Random Forest regressor on historical prices and built a responsive Flask app with interactive trend graphs, daily data updates, and automatic retraining.'],
['AI-Based Missing Person Finder','Computer vision · Machine learning','I built a computer vision system to help narrow the search for missing people. It combines facial analysis with estimated age and gender to filter potential matches for review.'],
['Student Attendance Tracking System','Python · Tkinter','I created a desktop app for recording, updating, and managing attendance. The graphical interface makes it easier to correct entries and keep student records accurate.']]
const dialog=document.querySelector('dialog')
data.forEach(([title,tech,desc],i)=>{
 const card=document.createElement('button')
 const cover='<img class="cover" src="projects.png" alt="" style="object-position:center '+i*50+'%">'
 card.innerHTML=cover+'<h3>'+title+'</h3>'+tech+'<span>View project <svg class="out"><use href="#up"/></svg></span>'
 card.onclick=()=>{
 dialog.querySelector('div').innerHTML=cover+'<h2>'+title+'</h2><span>'+tech+'</span><p>'+desc+'</p>'+(i===0?'<a class="btn primary" target="_blank" rel="noopener" href="https://github.com/MANVITH14/Crop-Price-Prediction">View on GitHub <svg class="out"><use href="#up"/></svg></a>':'<a class="btn primary" href="mailto:manvithmanu225@gmail.com?subject='+encodeURIComponent(title)+'">Ask about this project <svg class="out"><use href="#up"/></svg></a>')
 dialog.showModal()
 }
 document.querySelector('#cards').append(card)
})
dialog.querySelector('button').onclick=()=>dialog.close()
dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
