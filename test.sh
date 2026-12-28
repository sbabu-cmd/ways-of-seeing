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
 more.click();check(dialog.open&&dialog.innerText.includes(rooms[i][5]));dialog.close()
}
selectRoom(3);check(room===0)
check(document.documentElement.scrollWidth<=innerWidth)
document.body.innerText='PASS'
</script>
JS
for size in 390,844 1440,930; do
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless --disable-gpu --user-data-dir="$PWD/work/chrome" --window-size="$size" --dump-dom "file://$PWD/work/test.html" 2>work/log | grep '<body>PASS'
done
