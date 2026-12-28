set -eu
mkdir -p work
sed '/<\/script>/,$d' outputs/index.html > work/test.html
cat >> work/test.html <<'JS'
function check(ok){if(!ok)throw Error('Failed')}
check(tabs.children.length===3)
selectRoom(-1);check(room===2)
for(let i=0;i<3;i++){
 tabs.children[i].click()
 check(room===i)
 const before=canvas.toDataURL()
 canvas.dispatchEvent(new KeyboardEvent('keydown',{key:' ',bubbles:true}))
 check(before!==canvas.toDataURL())
 if(i===2){check(more.onclick===visit);continue}
 more.click();check(dialog.open&&dialog.innerText.includes(rooms[i][5]));dialog.close()
}
selectRoom(3);check(room===0)
check(document.documentElement.scrollWidth<=innerWidth)
const oldTurn=t
for(let clientX of [80,130])canvas.dispatchEvent(new PointerEvent('pointermove',{pointerType:'mouse',clientX}))
check(t!==oldTurn)
check(pins.length===30)
pins[1].click()
check(land.classList.contains('mapped')&&entries.textContent.includes('Hidden Valley'))
choose(-1);check(park.selectedIndex===29)
for(let i=0;i<30;i++){choose(i);check(entries.children.length===3&&parks[i][2]>0&&parks[i][2]<1000)}
replay.click();check(!land.classList.contains('mapped'))
document.body.innerText='PASS'
</script>
JS
for size in 390,844 1440,930; do
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless --disable-gpu --user-data-dir="$PWD/work/chrome" --window-size="$size" --dump-dom "file://$PWD/work/test.html" 2>work/log | grep '<body>PASS'
done
