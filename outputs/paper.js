// Build the print once per viewport. No animation loop or network texture.
(()=>{
 const sheet=document.createElement("canvas")
 sheet.id="paper"
 sheet.setAttribute("aria-hidden","true")
 document.body.append(sheet)
 const pen=sheet.getContext("2d")
 function printPaper(){
 const w=innerWidth,h=innerHeight,r=Math.min(devicePixelRatio,2)
 sheet.width=w*r;sheet.height=h*r
 pen.scale(r,r)
 const mode=new URLSearchParams(location.search).get("paper")||"horizon"
 document.body.dataset.paper=mode
 const narrow=w<800
 const size=Math.min(w,h)
 function engraving(cx,cy,scale,angle,ink,bands,phase){
 pen.save()
 pen.translate(cx,cy)
 pen.rotate(angle)
 pen.scale(scale,scale)
 for(let k=80;k>=0;k--){
 const d=k/80
 pen.beginPath()
 for(let i=0;i<=440;i++){
 const a=i*Math.PI/220
 const radius=(.17+d*.93)*(1+.09*Math.sin(3*a+phase+d*3)+.065*Math.cos(5*a-2*d)+.016*Math.sin(11*a+phase))
 const x=Math.cos(a)*radius*1.38+.16*Math.sin(d*4)
 const y=Math.sin(a)*radius
 if(i)pen.lineTo(x,y);else pen.moveTo(x,y)
 }
 pen.closePath()
 if(bands[k]){pen.fillStyle=bands[k];pen.fill()}
 pen.lineWidth=(k%8===0?1.35:.66)/scale
 pen.strokeStyle=ink
 pen.stroke()
 }
 pen.restore()
 }
 if(mode==="horizon"){
 // The ridges are drawn from the edge inwards, leaving the mosaic clear.
 const ridge=(level,amp,color,ink,phase)=>{
  for(let i=0;i<=58;i++){
   const t=i/58
   pen.beginPath()
   for(let j=0;j<=240;j++){
    const x=j/240
    const y=level+amp*(.57*Math.sin(x*6+phase)+.27*Math.sin(x*12+phase-t)+.18*Math.cos(x*17+t*3))+.20*t
    pen.lineTo(x*w,y*h)
   }
   if(i===0){pen.lineTo(w,h);pen.lineTo(0,h);pen.closePath();pen.fillStyle=color;pen.fill()}
   pen.strokeStyle=ink;pen.lineWidth=i%6===0?1.3:.65;pen.stroke()
  }
 }
 ridge(.929,.086,'#e9c49c','#b578495c',-2.05)
 ridge(.956,.071,'#b3bda1','#45624c80',-.4)
 ridge(1,.083,'#618271','#1f433e91',.66)
 return
 }
 if(mode==="silk"){
  for(let i=0;i<110;i++){
   const t=i/109
   pen.beginPath()
   pen.moveTo(-10,h*(.74+.32*t))
   pen.bezierCurveTo(.44*w,h*(1.16-.31*t),w*(.46+.28*t),h*(-.55+.9*t),w+10,h*(.08+.32*t))
   pen.strokeStyle=i%5?"#426552":"#996031";pen.lineWidth=.9;pen.stroke()
  }
 }else if(mode==="orbit"){
  pen.translate(w*(narrow?.5:.75),h*(narrow?.68:.43))
  for(let i=0;i<38;i++){
   pen.beginPath();pen.ellipse(0,0,size*.63,size*.38,i*Math.PI/38,0,Math.PI*2)
   pen.strokeStyle=i%2?"#526958":"#a06b41";pen.lineWidth=.84;pen.stroke()
  }
  pen.setTransform(r,0,0,r,0,0)
 }else if(mode==="dot"){
  for(let y=4;y<h;y+=10)for(let x=4;x<w;x+=10){
   const d=Math.hypot(x-w*.83,y-h*.51)
   const radius=.48+1.35*(.5+.5*Math.cos(d/27+1.3*Math.sin(y/85)))
   pen.fillStyle="#385849";pen.beginPath();pen.arc(x,y,radius,0,Math.PI*2);pen.fill()
  }
 }else{
 engraving(w*.95,h*(narrow?.54:.15),size*(narrow?.59:.73),-.84,"#97451e56",{80:"#e3a34018",69:"#d6824b22",49:"#db7f5540",33:"#bf492534"},1)
 engraving(-.04*w,h*.99,size*(narrow?.48:.5),-.46,"#31564565",{80:"#a3ae8e20",71:"#768f7233",48:"#4c725c44",32:"#2457445a"},3)
 }
 const wash=pen.createRadialGradient(.2*w,h*.4,0,.2*w,h*.4,size*.59)
 wash.addColorStop(0,'#faf5e7ed');wash.addColorStop(1,'#faf5e700')
 pen.fillStyle=wash;pen.fillRect(0,0,w,h)
 }
 printPaper()
 let timer
 window.addEventListener('resize',()=>{clearTimeout(timer);timer=setTimeout(printPaper,120)})
})()
