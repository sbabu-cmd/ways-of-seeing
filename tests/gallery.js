function check(ok) {
  if (!ok) {
    document.body.innerText = "FAIL " + new Error().stack;
    throw Error("Failed");
  }
}
check(tabs.children.length === 3);
check(atlas.hidden && homePanel.querySelectorAll(".skills details").length===6);
check([...document.links].every(link=>link.target==="_blank" && link.rel.includes("noopener")));
scrollTo(0, 500);
positionPins();
check(Math.abs(canvas.getBoundingClientRect().left+canvas.getBoundingClientRect().width/2-innerWidth/2)<3);
scrollTo(0,0);
positionPins();
check(
  desc.textContent.includes("minor in computer science"),
);
const proximity = tabs.children[2];
proximity.dispatchEvent(
  new PointerEvent("pointerenter", { pointerType: "mouse" }),
);
check(
  room === 0 &&
    intro.classList.contains("previewing") &&
    peek.textContent.includes("Proximity"),
);
proximity.dispatchEvent(new PointerEvent("pointerleave"));
check(!intro.classList.contains("previewing"));
selectRoom(-1);
check(room === 2);
for (let i = 0; i < 3; i++) {
  tabs.children[i].click();
  check(room === i);
  const before = canvas.toDataURL();
  canvas.dispatchEvent(
    new KeyboardEvent("keydown", { key: " ", bubbles: true }),
  );
  if (i !== 2) check(before !== canvas.toDataURL());
  if (i === 2) {
    check(more.onclick === visit);
    continue;
  }
  check(atlas.hidden && ![homePanel,workPanel][i].hidden);
}
selectRoom(3);
check(room === 0);
check(document.documentElement.scrollWidth <= innerWidth);
const oldTurn = t;
for (let clientX of [80, 130])
  canvas.dispatchEvent(
    new PointerEvent("pointermove", { pointerType: "mouse", clientX }),
  );
check(t !== oldTurn);
check(pins.length === 19);
selectRoom(1);
targets.forEach((b, i) => {
  b.click();
  check(active === i && !project.hidden);
  check(i===2 ? project.querySelector("img").src.endsWith("markets.webp") : project.querySelectorAll(".metric").length===3);
  b.click();
  check(project.hidden);
});
selectRoom(2);
stage.getAnimations().forEach((a) => a.finish());
positionPins();
const first = pins[0],
  initial = first.getBoundingClientRect().width;
scrollTo(0, document.documentElement.scrollHeight);
positionPins();
check(
  land.classList.contains("mapped") &&
    first === pins[0] &&
    first.getBoundingClientRect().width < initial,
);
choose(6);
check(!note.hidden && park.value === "Yosemite");
dismiss.click();
check(note.hidden);
scrollTo(0, 0);
positionPins();
check(
  !land.classList.contains("mapped") &&
    first.getBoundingClientRect().width === initial,
);
pins[1].click();
check(
  land.classList.contains("mapped") &&
    entries.textContent.includes("Hidden Valley"),
);
choose(-1);
check(park.selectedIndex === 18);
for (let i = 0; i < 19; i++) {
  choose(i);
  check(entries.children.length === 3 && parks[i][2] > 0 && parks[i][2] < 1000);
}
replay.click();
positionPins();
check(room === 2 && note.hidden);
check(!gamescope.open && scores.children.length === 5);
toggleMetric.click();
check(scores.textContent.includes("236.67"));
toggleMetric.click();
filterProjects("Product");
check(!gamescope.hidden && !archive[3].hidden && !archive[2].hidden);
filterProjects("All");
check(archive.every(item=>item.tagName==="DETAILS"&&!item.hidden));
