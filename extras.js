const badge=document.querySelector('#badge')
let grip
function tiltBadge(dx,dy){
 const clamp=(n,max)=>Math.max(-max,Math.min(max,n))
 const x=clamp(dx,badge.offsetWidth*.58), y=clamp(dy,badge.offsetHeight*.29)
 badge.style.transform='translate(-50%,-50%) translate3d('+x+'px,'+y+'px,35px) rotateZ('+x*.12+'deg) rotateY('+x*.28+'deg) rotateX('+-y*.25+'deg)'
}
badge.onpointerdown=e=>{
 badge.setPointerCapture(e.pointerId)
 grip=[e.clientX,e.clientY]
 tiltBadge(0,0)
}
badge.onpointermove=e=>{if(grip)tiltBadge(e.clientX-grip[0],e.clientY-grip[1])}
badge.onlostpointercapture=()=>{grip=null;badge.style.transform=''}
badge.onkeydown=e=>{
 const dir={ArrowRight:[70,0],ArrowLeft:[-70,0],ArrowUp:[0,-65],ArrowDown:[0,65]}[e.key]
 if(dir){e.preventDefault();tiltBadge(...dir)}
}
badge.onkeyup=badge.onblur=()=>badge.style.transform=''

const ask=document.querySelector('#ask'),chat=document.querySelector('#chat')
const input=chat.querySelector('input'),log=document.querySelector('#log')
function openChat(open){
 chat.hidden=!open
 ask.hidden=open
 ask.setAttribute('aria-expanded',open)
 ;(open?input:ask).focus({preventScroll:true})
}
ask.onclick=()=>openChat(true)
chat.querySelector('.chatTop button').onclick=()=>openChat(false)
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!chat.hidden&&!dialog.open)openChat(false)})

// Each topic pairs example queries with a verified response and optional actions.
const topics=[
 ['who is manvith|manvith|introduce yourself|about him|background profile summary|hello hi hey','Manvith is a final-year AI and Data Science engineering student in Mangaluru. He works with machine learning, Python and AWS.',['About']],
 ['skills|coding languages|python|java|technologies tools tech stack|programming languages|python java c++ c html css|databases mysql mongodb|visualization power bi excel tableau','Manvith programs in Python, Java, C and C++. He also uses HTML, CSS, Flask, MySQL, MongoDB, Power BI, Tableau and Excel.',['About']],
 ['projects|what has he built|portfolio work samples|machine learning applications|show projects','Manvith built a crop price predictor, an AI missing person finder and a student attendance app. Select a project to see how it works.',[0,1,2]],
 ['crop price prediction|farming farmers prices forecasts|random forest flask|pepper coconut arecanut|crop project','', [0,'Source']],
 ['missing person finder|people facial recognition face detection|computer vision age gender|missing project','',[1]],
 ['attendance tracking|student attendance project|tkinter desktop gui','',[2]],
 ['education|college|degree|graduate|college university degree school|where does he study|graduation graduate year|ajiet qualification course studying','Manvith is pursuing a B.E. in Artificial Intelligence and Data Science at AJ Institute of Engineering & Technology, Mangaluru, with graduation expected in 2027. He completed PCMC in Mulki in 2023.',['Experience']],
 ['internship|aws|experience|internship intern experience|work history|aws cloud computing|smartbridge s3 ec2|where worked','In 2026, Manvith completed a virtual AWS cloud internship at SmartBridge. He practiced using EC2 and S3 and studied deployment models, architecture and cloud security.',['Experience']],
 ['certificates|certifications|certificates certifications credentials|nptel coursera forage tata','His certifications cover GenAI data analytics (Tata via Forage), Tableau dashboards and storytelling (Coursera), and Python (NPTEL, IIT Madras).',['Experience']],
 ['contact|email|phone|linkedin|github|contact email address|phone number call|reach connect message|linkedin github social links','Email manvithmanu225@gmail.com or call +91 86181 53704.',['Email','Call','LinkedIn','GitHub']],
 ['location|based|location based live city hometown where from','Manvith is based in Mangaluru, Karnataka, India.',['Contact']],
 ['resume|cv|resume cv download pdf','Download Manvith’s résumé here.',['Résumé']],
 ['hire|available|hire available job opportunities roles career looking for|open to work','Manvith is seeking entry-level roles in data science, AI/ML or software development.',['Email','Résumé']]
]
data.forEach(([title,tech,desc],i)=>{
 topics[i+3][1]=title+' — '+desc.replace(/\bI /g,'Manvith ')
})
// Fit a TF-IDF nearest-neighbor classifier in the browser. Unknown questions abstain.
const stop=new Set('what which how when where is does do did he his him you your are a an the in with of and to can i me please show tell about has for'.split(' '))
function words(text){
 return (text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').match(/[a-z0-9+]+/g)||[])
 .filter(w=>!stop.has(w)).map(w=>w.length>4?w.replace(/s$/,''):w)
}
const samples=topics.flatMap(([qs],id)=>qs.split('|').map(q=>({id,tokens:words(q)})))
const freq=new Map()
for(const {tokens} of samples)for(const w of new Set(tokens))freq.set(w,(freq.get(w)||0)+1)
function vector(tokens){
 const v=new Map()
 for(const w of tokens)v.set(w,Math.log(1+samples.length/(freq.get(w)||1)))
 const norm=Math.hypot(...v.values())
 for(const [w,x] of v)v.set(w,x/norm)
 return v
}
for(const row of samples)row.v=vector(row.tokens)
let last
function answer(text){
 const tokens=words(text)
 if(tokens.length>1)tokens.splice(0,tokens.length,...tokens.filter(w=>w!=='manvith'))
 if(last>=3&&last<=5&&/^(more|tell me more|how does it work|what tech did he use|what was used|tech stack)[?.! ]*$/i.test(text))
 return ['',data[last-3][1]+'. '+topics[last][1],[last-3]]
 const query=vector(tokens)
 let best=.34,id
 for(const row of samples){
 let score=0
 for(const [w,x] of row.v)score+=x*(query.get(w)||0)
 if(score>best){best=score;id=row.id}
 }
 last=id
 return topics[id]||['','I couldn’t find that in Manvith’s résumé. Try asking about his projects, college or AWS internship, or email him directly.',['Email']]
}
function bubble(text,question=false){
 const div=document.createElement('div')
 div.textContent=text
 if(question)div.className='question'
 log.append(div)
 return div
}
const historyTurns=[]
const actionMap=new Map(Object.entries({crop:0,finder:1,attendance:2,resume:'Résumé',email:'Email',phone:'Call',github:'GitHub',linkedin:'LinkedIn',source:'Source'}))
let pending=false,localMode=false
const notice=chat.querySelector('.notice')
const cloudNotice=notice.textContent
const localNotice='Local AI active on this device. Small models can make mistakes. Check details against the résumé.'
const profile=topics.map(topic=>topic[1]).join('\n')
async function nativeReply(messages){
 const session=await window.LanguageModel.create({
   initialPrompts:[{role:'system',content:'Answer any question concisely. For questions about Manvith, use only these facts: '+profile}]
 })
 try{return await session.prompt(messages)}
 finally{session.destroy()}
}
async function respond(messages,reply){
 if(localMode==='native')return nativeReply(messages)
 if(localMode){
   const {generate}=await import('./local-ai.js')

   return generate(messages,profile,status=>{reply.textContent=status})
 }
 const response=await fetch('/api/chat',{
   method:'POST',headers:{'Content-Type':'application/json'},
   body:JSON.stringify({messages}),signal:AbortSignal.timeout(28000)
 })
 if(!response.ok){
   if(window.LanguageModel && await window.LanguageModel.availability()==='available'){
     localMode='native'
     return nativeReply(messages)
   }
   throw new Error(String(response.status))
 }
 return (await response.json()).answer
}
async function send(text){
 text=text.trim()
 if(!text||pending)return
 pending=true
 input.value=''
 const buttons=chat.querySelectorAll('form button,#prompts button')
 buttons.forEach(button=>button.disabled=true)
 bubble(text,true)
 const reply=bubble('Thinking…')
 log.scrollTop=log.scrollHeight
 const question={role:'user',content:text}
 let actions=[]
 try{
 const output=await respond([...historyTurns.slice(-8),question],reply)
 const message=output.replace(/\[\[([a-z]+)\]\]/gi,(_,key)=>{
 const action=actionMap.get(key.toLowerCase())
 if(action!==undefined&&!actions.includes(action))actions.push(action)
 return ''
 }).trim()
 if(!message)throw new Error('empty')
 reply.textContent=message
 if(localMode){
   notice.textContent=localNotice
   actions=['Résumé','Email']
 }
 historyTurns.push(question,{role:'assistant',content:message.slice(0,3000)})
 if(historyTurns.length>8)historyTurns.splice(0,2)
 }catch(error){
 const [,fact,links]=answer(text)
 const failedLocal=localMode
 localMode=false
 notice.textContent=cloudNotice
 reply.textContent=failedLocal?'This device could not load local AI.':error.message==='429'?'Please try again in a minute.':'Cloud AI is unavailable.'
 const retry=document.createElement('button')
 retry.className='localLoad'
 retry.textContent='Answer on device · Download AI (~540 MB)'
 retry.onclick=()=>{
   if(pending)return
   localMode=true
   notice.textContent=localNotice
   retry.remove()
   send(text)
 }
 reply.append(retry)
 reply.append(document.createTextNode('Résumé lookup: '+fact))
 actions=links
 }finally{
 pending=false
 buttons.forEach(button=>button.disabled=false)
 }
 for(const action of actions){
 const a=document.createElement('a')
 if(typeof action==='number'){
 a.href='#projects';a.textContent=data[action][0]
 a.onclick=e=>{e.preventDefault();document.querySelectorAll('#cards button')[action].click()}
 }else{
 const target={Email:'[aria-label="Email"]',Call:'a[href^="tel"]',LinkedIn:'[aria-label="LinkedIn"]',GitHub:'[aria-label="GitHub"]',Résumé:'.resume'}[action]
 a.textContent=action
 a.insertAdjacentHTML('beforeend',' <svg class="out"><use href="#up"/></svg>')
 if(target){
 const link=document.querySelector(target)
 a.href=link.href
 if(link.hasAttribute('download'))a.download='Manvith-Resume.pdf'
 }else if(action==='Source')a.href='https://github.com/MANVITH14/Crop-Price-Prediction'
 else{a.href='#'+action.toLowerCase();a.onclick=()=>openChat(false)}
 if(a.protocol==='https:'&&!a.getAttribute('href').startsWith('#')){a.target='_blank';a.rel='noopener'}
 }
 reply.append(a)
 }
 log.scrollTop=Math.min(log.scrollHeight-log.clientHeight,reply.offsetTop-log.offsetTop)
}
chat.querySelector('form').onsubmit=e=>{e.preventDefault();send(input.value)}
for(const button of chat.querySelectorAll('#prompts button'))button.onclick=()=>send(button.textContent)
