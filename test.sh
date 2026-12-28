set -eu
mkdir -p work
cp outputs/styles.css work/
sed '/<script src=/,$d' outputs/index.html > work/test.html
echo '<script src="gallery.js"></script><script>' >> work/test.html
cp outputs/gallery.js work/
cat >> work/test.html <<'JS'
function check(ok){if(!ok){document.body.innerText="FAIL "+new Error().stack;throw Error("Failed")}}
check(tabs.children.length===3)
check(desc.textContent.includes("minor in computer science")&&!rooms[0][6].includes("minor"))
const proximity=tabs.children[2];proximity.dispatchEvent(new PointerEvent("pointerenter",{pointerType:"mouse"}));check(room===0&&intro.classList.contains("previewing")&&peek.textContent.includes("Proximity"));proximity.dispatchEvent(new PointerEvent("pointerleave"));check(!intro.classList.contains("previewing"))
selectRoom(-1);check(room===2)
for(let i=0;i<3;i++){
 tabs.children[i].click()
 check(room===i)
 const before=canvas.toDataURL()
 canvas.dispatchEvent(new KeyboardEvent('keydown',{key:' ',bubbles:true}))
 if(i!==2)check(before!==canvas.toDataURL())
 if(i===2){check(more.onclick===visit);continue}
 more.click();check(dialog.open&&dialog.innerText.includes(rooms[i][5]));dialog.close()
}
selectRoom(3);check(room===0)
check(document.documentElement.scrollWidth<=innerWidth)
const oldTurn=t
for(let clientX of [80,130])canvas.dispatchEvent(new PointerEvent('pointermove',{pointerType:'mouse',clientX}))
check(t!==oldTurn)
check(pins.length===30)
selectRoom(1);targets.forEach((b,i)=>{b.click();check(active===i&&!project.hidden);b.click();check(project.hidden)})
selectRoom(2);stage.getAnimations().forEach(a=>a.finish());positionPins();const first=pins[0],initial=first.getBoundingClientRect().width
scrollTo(0,document.documentElement.scrollHeight);positionPins();check(land.classList.contains("mapped")&&first===pins[0]&&first.getBoundingClientRect().width<initial)
choose(17);check(!note.hidden&&park.value==="Rocky Mountain");dismiss.click();check(note.hidden)
scrollTo(0,0);positionPins();check(!land.classList.contains("mapped")&&first.getBoundingClientRect().width===initial)
pins[1].click()
check(land.classList.contains('mapped')&&entries.textContent.includes('Hidden Valley'))
choose(-1);check(park.selectedIndex===29)
for(let i=0;i<30;i++){choose(i);check(entries.children.length===3&&parks[i][2]>0&&parks[i][2]<1000)}
replay.click();positionPins();check(room===2&&note.hidden)
document.body.innerText='PASS'
</script>
JS
for size in 390,844 1440,930; do
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless --disable-gpu --user-data-dir="$PWD/work/chrome" --window-size="$size" --dump-dom "file://$PWD/work/test.html" 2>work/log | grep '<body>PASS'
done
