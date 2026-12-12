const canvas=document.querySelector('canvas'),ctx=canvas.getContext('2d')
const {sin,cos,PI}=Math, tau=2*PI
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
let spin=0, tilt=0, drag, time=0, previous=0, visible=true
let seed=975
function rand(){seed=seed*16807%2147483647;return seed/2147483647}
const dust=Array.from({length:1800},()=>[rand()*1000-500,rand()*900-450,rand()**4*1.8+.4])
const strands=Array.from({length:96},(_,i)=>[i*tau/96,rand()**3*32,rand()])
function glow(x,y,r,color){
 const g=ctx.createRadialGradient(x,y,0,x,y,r)
 g.addColorStop(0,color);g.addColorStop(1,'transparent')
 ctx.fillStyle=g;ctx.fillRect(x-r,y-r,r*2,r*2)
}
function draw(){
 const scale=canvas.width/1000
 ctx.setTransform(scale,0,0,scale,canvas.width/2,canvas.height*.48)
 ctx.clearRect(-500,-500,1000,1050)
 ctx.globalCompositeOperation='lighter'
 glow(0,0,470,'#42179840')
 ctx.fillStyle='#bea2ff'
 for(const [x,y,r] of dust){
 ctx.globalAlpha=Math.max(0,1-(x*x+y*y)/225000)*(.5+.32*sin(time*2+x))
 ctx.fillRect(x,y,r,r)
 }
 ctx.globalAlpha=1
 ctx.save();ctx.rotate(-.61)
 for(let i=0;i<3;i++){
 ctx.beginPath();ctx.ellipse(0,0,445-i*21,195+i*59,i*.39-.29,0,tau);ctx.strokeStyle='#b493ff45';ctx.lineWidth=1;ctx.stroke()
 }
 ctx.restore()
 const angle=-.72+sin(time*.36)*.13+spin, ca=cos(angle),sa=sin(angle)
 const pitch=.94+.14*cos(time*.47)+tilt, cp=cos(pitch),sp=sin(pitch)
 const gradient=ctx.createLinearGradient(-270,-190,270,190)
 ;['#7297ff','#9861ff','#cf89ff','#ff89bf','#ffb48c'].forEach((v,i)=>gradient.addColorStop(i/4,v))
 ctx.fillStyle=ctx.strokeStyle=gradient
 const ring=[]
 for(let j=0;j<=300;j++){
 const u=tau*j/300, a=3*u+time*.62
 ring.push([cos(u),sin(u),245+24*cos(a),72*sin(a),2*u+.66*sin(a)+time*.36,98+22*sin(a+1)])
 }
 for(const [v,noise,k] of strands){
 const line=k>.68
 if(line)ctx.beginPath()
 let j=0
 for(const [cu,su,R,H,w,B] of ring){
 const phase=v+w, radius=B+noise+15*sin(v*4+time)
 const r=R+radius*cos(phase),h=H+radius*sin(phase)
 const x=r*cu,y=r*su*cp-h*sp,z=r*su*sp+h*cp
 const d=1050/(1080-z*.47)
 const X=(x*ca-y*sa)*d,Y=(x*sa+y*ca)*d
 if(line)ctx.lineTo(X,Y)
 const size=(1.15+k*1.95)*d
 ctx.globalAlpha=(.42+.25*sin(v*5+time*.4)+.18*k)*d*.81
 const jitter=noise*.47
 ctx.fillRect(X+jitter*sin(j*57+v),Y+jitter*cos(j*43+v),size,size);j++
 }
 if(line){ctx.globalAlpha=.135;ctx.lineWidth=.84;ctx.stroke()}
 }
 ctx.globalAlpha=1
 for(const [x,y,r] of [[-302,-214,4],[213,-309,6],[340,95,4],[-285,275,6],[120,318,3],[-380,22,3],[24,-335,2]]){
 const a=x+sin(time*.6+y)*6,b=y+cos(time*.8+x)*6
 glow(a,b,r*6,x>0?'#ff89cb99':'#ab81ffbb')
 ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(a,b,r*.72,0,tau);ctx.fill()
 }
}
function resize(){canvas.width=canvas.height=Math.round(canvas.clientWidth*Math.min(devicePixelRatio,2));draw()}
new ResizeObserver(resize).observe(canvas)
new IntersectionObserver(([entry])=>visible=entry.isIntersecting).observe(canvas)
canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,spin,tilt]}
canvas.onlostpointercapture=()=>drag=null
canvas.onpointermove=e=>{
 if(!drag)return
 spin=drag[2]+(e.clientX-drag[0])*.009
 tilt=drag[3]+(e.clientY-drag[1])*.009
 if(reduced.matches)draw()
}
function frame(now){
 if(visible&&document.querySelector("#chat").hidden&&!reduced.matches&&now-previous>32){
 time+=Math.min(now-previous,70)*.001;previous=now;draw()
 }
 requestAnimationFrame(frame)
}
requestAnimationFrame(frame)
