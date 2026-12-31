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
 engraving(w*.95,h*(narrow?.54:.15),size*(narrow?.59:.73),-.84,"#97451e56",{80:"#e3a34018",69:"#d6824b22",49:"#db7f5540",33:"#bf492534"},1)
 engraving(-.04*w,h*.99,size*(narrow?.48:.5),-.46,"#31564565",{80:"#a3ae8e20",71:"#768f7233",48:"#4c725c44",32:"#2457445a"},3)
 const wash=pen.createRadialGradient(.2*w,h*.4,0,.2*w,h*.4,size*.59)
 wash.addColorStop(0,'#faf5e7ed');wash.addColorStop(1,'#faf5e700')
 pen.fillStyle=wash;pen.fillRect(0,0,w,h)
 }
 printPaper()
 let timer
 window.addEventListener('resize',()=>{clearTimeout(timer);timer=setTimeout(printPaper,120)})
})()
