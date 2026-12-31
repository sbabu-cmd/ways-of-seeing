const rooms = [
  [
    "Kaleidoscope",
    "Sanmita Babu",
    "Cognitive science with a minor in computer science at UC San Diego, class of 2028.",
    "Experience",
    matchMedia("(pointer: coarse)").matches
      ? "Drag to twist"
      : "Hover to twist · drag on touch",
  ],
  [
    "Closure",
    "In the <br>gaps",
    "Can you see the triangle? Your mind fills in edges that were never there. Press any circle to break the illusion and uncover a project.",
    "Selected work",
    "Pick a circle · press again to reset",
  ],
  [
    "Proximity",
    "On the <br>move",
    "I’ve visited around 30 U.S. national parks. Here are 19 of them. Drag to regroup them, then scroll down to see where they land.",
    "Map the dots",
    "Drag sideways to regroup the dots",
    "Field notes",
    "I like to explore a place on foot. I’ve visited around 30 national parks across the U.S., and I could map my California hikes from memory.",
    "I’d draw a second map for food. I love finding places to eat when I travel and exploring different cuisines in my own kitchen. Then there’s the soundtrack. Music comes with me everywhere.",
  ],
];
const canvas = document.querySelector("canvas"),
  ctx = canvas.getContext("2d");
let room = 0,
  t = 0,
  start;
function goTo(el){
 el.focus({preventScroll:true})
 el.scrollIntoView({behavior:motion(),block:"start"})
}
function goRoom(i){
 selectRoom(i)
 backToGallery()
}
document.querySelectorAll("[data-room]").forEach(b=>b.onclick=()=>goRoom(+b.dataset.room))
const intro = document.querySelector("article");
const peek = document.createElement("div");
peek.className = "peek";
peek.setAttribute("aria-hidden", "true");
intro.append(peek);
function clearPreview() {
  intro.classList.remove("previewing");
}
function previewExhibit(i) {
  if (room === i) return clearPreview();
  const right = [1, 0, 2].indexOf(i) > [1, 0, 2].indexOf(room);
  intro.style.setProperty("--from", right ? "14px" : "-14px");
  const cues = [
    "Turn a mosaic with your cursor.",
    "Open the circles to explore my work.",
    "Follow nineteen dots to a map of national parks.",
  ];
  peek.innerHTML =
    "<strong>" +
    rooms[i][0] +
    "</strong><p>" +
    cues[i] +
    "</p><span>" +
    (right ? "Explore →" : "← Explore") +
    "</span>";
  intro.classList.add("previewing");
}
rooms.forEach(([name], i) => {
  let btn = document.createElement("button");
  btn.innerHTML = name+'<span class="sub">'+["About","Projects","Field notes"][i]+'</span>';
  btn.onpointerenter = (e) => {
    if (e.pointerType === "mouse") previewExhibit(i);
  };
  btn.onfocus = () => {
    if (btn.matches(":focus-visible")) previewExhibit(i);
  };
  btn.onblur = btn.onpointerleave = clearPreview;
  btn.onclick = () => selectRoom(i);
  tabs.append(btn);
});
const stage = document.querySelector("main"),
  reduced = matchMedia("(prefers-reduced-motion: reduce)");
let swipe;
stage.addEventListener(
  "touchstart",
  (e) => (swipe = e.target === canvas ? null : e.touches[0]),
);
stage.addEventListener("touchend", (e) => {
  if (!swipe) return;
  let dx = e.changedTouches[0].clientX - swipe.clientX;
  if (
    Math.abs(dx) > 60 &&
    Math.abs(dx) > Math.abs(e.changedTouches[0].clientY - swipe.clientY)
  )
    selectRoom(room + Math.sign(dx));
});
let lastWheel = -Infinity;
stage.onwheel = (e) => {
  if (Math.abs(e.deltaX) > Math.max(6, Math.abs(e.deltaY))) {
    e.preventDefault();
    if (e.timeStamp - lastWheel > 300) selectRoom(room - Math.sign(e.deltaX));
    lastWheel = e.timeStamp;
  }
};
const turns = [0, 0, 0];
function selectRoom(i) {
  clearPreview();
  let dir = (i - room + 3) % 3 === 1 ? -1 : 1;
  turns[room] = t;
  if ((i + 3) % 3 !== room && !reduced.matches) {
    const old = stage.cloneNode(true);
    old.querySelectorAll("[id]").forEach((x) => x.removeAttribute("id"));
    old.inert = true;
    old.querySelector("canvas").getContext("2d").drawImage(canvas, 0, 0);
    Object.assign(old.style, {
      position: "absolute",
      width: stage.offsetWidth + "px",
      top: stage.offsetTop + "px",
    });
    stage.before(old);
    let timing = { duration: 580, easing: "cubic-bezier(.22,.72,.18,1)" };
    old.animate(
      [
        { transform: "translateX(0)" },
        { transform: "translateX(" + -dir * 100 + "vw)" },
      ],
      timing,
    ).onfinish = () => old.remove();
    stage.animate(
      [
        { transform: "translateX(" + dir * 100 + "vw)" },
        { transform: "translateX(0)" },
      ],
      timing,
    );
  }
  follow();
  room = (i + 3) % 3;
  document.body.dataset.exhibit=room;
  const homeControl=document.querySelector("header .return");if(homeControl)homeControl.disabled=room===0
  figure.style.transform=canvas.style.transform=hint.style.opacity=""
  homePanel.hidden=room!==0
  workPanel.hidden=room!==1
  atlas.hidden=room!==2
  fieldNotes.hidden=room!==2
  document.querySelector("footer").inert=false
  document.querySelector("footer").style.opacity=figure.style.opacity=1
  if(room!==2)dismiss.click()
  cancelAnimationFrame(spin);
  opening = 0;
  active = -1;
  project.hidden = true;
  targets.forEach((b) => {
    b.hidden = room !== 1;
    b.setAttribute("aria-pressed", "false");
  });
  t = turns[room];
  let [name, title, text, action, instruction] = rooms[room];
  titleText.innerHTML = title;
  canvas.setAttribute(
    "aria-label",
    [
      "Turn the kaleidoscope",
      "Rotate the circles around the implied triangle",
      "Switch nineteen dots between rows and columns",
    ][room],
  );
  canvas.setAttribute("aria-describedby", "hint");
  desc.textContent = text;
  hint.textContent =
    reduced.matches && !room ? "Tap or press Space to turn" : instruction;
  more.innerHTML = action + " ↓";
  more.onclick = room === 2 ? visit : () => goTo(room===0?experience:workHeading);
  Array.from(tabs.children).forEach((el, j) =>
    el.setAttribute("aria-current", j === room),
  );
  draw();
}
const tau = Math.PI * 2,
  green = "#203e33",
  red = "#ce482b",
  pink = "#edaa98",
  sage = "#97a587",
  gold = "#e9a437";
function dot(x, y, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, tau);
  ctx.fill();
}
function petal(d, w, h, color, angle = 0) {
  ctx.save();
  ctx.rotate(angle);
  ctx.translate(0, -d);
  ctx.fillStyle = color;
  ctx.fill(
    new Path2D(
      "M0 0 Q" +
        w +
        " " +
        -h * 0.45 +
        " 0 " +
        -h +
        " Q" +
        -w +
        " " +
        -h * 0.45 +
        " 0 0",
    ),
  );
  ctx.restore();
}
let opening = 0,
  active = -1,
  spin;
const figure = canvas.parentElement;
const project = document.createElement("div");
project.id = "project";
project.setAttribute("aria-live", "polite");
figure.append(project);
const targets = [
  [78.2, 66.3],
  [21.8, 66.3],
  [50, 17.4],
].map(([x, y], i) => {
  const b = document.createElement("button");
  b.className = "target";
  b.style.cssText = "left:" + x + "%;top:" + y + "%";
  b.setAttribute(
    "aria-label",
    ["Cornell Lab", "Lumnus", "Gaming markets"][i],
  );
  b.onclick = () => openWork(active === i ? -1 : i);
  figure.append(b);
  return b;
});
function projectEvidence(i) {
  if(i===2)return '<a class="dataPreview" href="https://public.tableau.com/app/profile/sanmita.babu/viz/GamingIntelligence/01Overview_1" target="_blank" rel="noopener"><img src="markets.webp" alt="Regional game sales by genre in Tableau">Open Tableau ↗</a>'
  const metrics=i===0?[["14","centers"],["90+","users"],["< 2 min","search time"]]:[["375 px","mobile comparison"],["100svh","hero height"],["3","button states"]]
  return metrics.map(([value,label],index)=>'<span class="metric" style="--delay:'+index*85+'ms"><b>'+value+'</b>'+label+'</span>').join('')+'<button class="dataPreview" id="readStudy">Open study ↗</button>'
}
project.addEventListener("click",e=>{if(e.target.id==="readStudy")openIndex(active===0?"cornell":"lumnus")})
function openWork(i) {
  active = i;
  targets.forEach((b, j) => b.setAttribute("aria-pressed", i === j));
  project.hidden = i < 0;
  if (i >= 0) {
    const [x, y] = [
      [78, 66],
      [22, 66],
      [50, 17],
    ][i];
    project.innerHTML =
      '<svg viewBox="0 0 100 100"><path stroke="#b84227" stroke-width=".45" d="M50 46 L' +
      x +
      " " +
      y +
      '"/><circle cx="' +
      x +
      '" cy="' +
      y +
      '" r="1.25" fill="#b84227"/></svg><div><strong>' +
      targets[i].ariaLabel +
      "</strong>" +
      projectEvidence(i) +
      "</div>";
  }
  cancelAnimationFrame(spin);
  let from = opening,
    begin = performance.now();
  function step(now) {
    let f = reduced.matches ? 1 : Math.min(1, (now - begin) / 460);
    opening = from + ((i < 0 ? 0 : 1) - from) * (1 - (1 - f) ** 3);
    draw();
    if (f < 1) spin = requestAnimationFrame(step);
  }
  step(begin);
}
function draw() {
  ctx.setTransform(2, 0, 0, 2, 700, 700);
  ctx.clearRect(-350, -350, 700, 700);
  if (room === 0) {
    const cream = "#fae7c7",
      blue = "#59818a",
      ink = "#192f30";
    const colors = [
      green,
      cream,
      red,
      gold,
      pink,
      blue,
      sage,
      ink,
      "#ae4938",
      cream,
    ];
    ctx.rotate(t * 0.17);
    for (let i = 0; i < 16; i++) {
      ctx.save();
      ctx.rotate((Math.floor(i / 2) * tau) / 8);
      ctx.scale(i % 2 ? -1 : 1, 1);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, 338, -0.001, tau / 16 + 0.001);
      ctx.clip();
      ctx.fillStyle = cream;
      ctx.fillRect(0, -1, 340, 150);
      for (let j = 0; j < 9; j++) {
        let r = j * 43 + 12 * Math.sin(j + t),
          a = 0.17 * Math.sin(j * 2 + t);
        for (let k = -2; k < 7; k++) {
          let q = k * 0.112 + a;
          function vertex(radius, angle) {
            ctx.lineTo(radius * Math.cos(angle), radius * Math.sin(angle));
          }
          ctx.beginPath();
          vertex(r - 28, q);
          vertex(r + 9, q - 0.12);
          vertex(r + 63, q);
          vertex(r + 15, q + 0.12);
          ctx.closePath();
          ctx.fillStyle = colors[(j * 3 + k + 12) % 10];
          ctx.fill();
        }
      }
      for (let j = 0; j < 4; j++) {
        ctx.save();
        ctx.rotate(((j % 2) * tau) / 16 + 0.065 * Math.sin(t * 1.5 + j));
        ctx.translate(70 + j * 76 + 18 * Math.sin(t * 2 + j), 0);
        ctx.rotate(Math.PI / 2 + 0.24 * Math.sin(t + j));
        for (let k = 0; k < 5; k++)
          petal(
            -48 + k * 8,
            68 - k * 13,
            108 - k * 17,
            colors[[7, 4, 2, 3, 9][k] + j > 9 ? 1 : [7, 4, 2, 3, 9][k] + j],
          );
        ctx.restore();
      }
      for (let j = 0; j < 3; j++) {
        ctx.rotate(0.097);
        petal(
          0,
          10,
          100 + 26 * Math.cos(t + j),
          [red, gold, cream][j],
          Math.PI / 2,
        );
        for (let k = 0; k < 6; k++) dot(200 + k * 5, 0, 1.7, cream);
      }
      ctx.restore();
    }
  } else if (room === 1) {
    for (let i = 0; i < 3; i++) {
      ctx.rotate(tau / 3);
      ctx.save();
      ctx.translate(0, -228);
      ctx.rotate(t + opening * Math.PI * (i === 1 ? -1 : 1));
      ctx.fillStyle = [green, red, green][i];
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, 110, tau / 3, (tau * 7) / 6);
      ctx.fill();
      ctx.clip();
      for (let j = 1; j < 19; j++) {
        ctx.strokeStyle = [gold, pink, "#faf7ee", sage][j % 4];
        ctx.lineWidth = j % 3 ? 1.5 : 4;
        ctx.beginPath();
        ctx.arc(0, 0, 6 * j, 0, tau);
        ctx.stroke();
      }
      ctx.restore();
    }
  } else {
    positionPins();
  }
}
canvas.onpointerdown = (e) => {
  canvas.setPointerCapture(e.pointerId);
  start = [e.clientX, t];
};
let hoverX, hoverY, frame;
canvas.onpointerleave = () => (hoverX = undefined);
canvas.onpointermove = (e) => {
  if (reduced.matches && !e.buttons) return;
  if (room === 0 && e.pointerType === "mouse" && !e.buttons) {
    if (hoverX !== undefined) {
      t +=
        ((e.clientX - hoverX) * 3.5 + (e.clientY - hoverY) * 1.7) /
        canvas.clientWidth;
      if (!frame)
        frame = requestAnimationFrame(() => {
          frame = 0;
          draw();
        });
    }
    hoverX = e.clientX;
    hoverY = e.clientY;
    return;
  }
  hoverX = undefined;
  if (canvas.hasPointerCapture(e.pointerId)) {
    t = start[1] + ((e.clientX - start[0]) * 6) / canvas.clientWidth;
    draw();
  }
};
canvas.onpointerup = (e) => {
  if (Math.abs(e.clientX - start[0]) < 3) {
    if(!room&&e.pointerType==="mouse"&&ringIndex(e)!==null){
      const index=ringIndex(e)
      if(index===2){goRoom(1);openWork(2)}else openIndex(["cornell","lumnus"][index])
      return
    }
    t += room === 2 ? Math.PI : 1;
    draw();
  }
};
document.onkeydown = (e) => {
  if (
    e.target.closest(".panel") ||
    e.target.tagName === "SELECT" ||
    scrollY > innerHeight * 0.6
  )
    return;
  if (e.key === "ArrowRight" || e.key === "ArrowLeft")
    selectRoom(room + (e.key === "ArrowRight" ? -1 : 1));
  if (e.target === canvas && ["Enter", " "].includes(e.key)) {
    e.preventDefault();
    t += room === 2 ? Math.PI : 1;
    draw();
  }
};

const parks = [
  [
    "Death Valley",
    "CA",
    133,
    327,
    "Golden Canyon",
    "Last Kind Words Saloon – Furnace Creek, CA",
    "Sundown – Gin & Tonic",
    "deva1",
  ],
  [
    "Joshua Tree",
    "CA",
    133,
    385,
    "Hidden Valley",
    "Crossroads Cafe – Joshua Tree, CA",
    "Paper Planes – M.I.A.",
    "jotr0",
  ],
  [
    "Kings Canyon",
    "CA",
    104,
    311,
    "Zumwalt Meadow",
    "Grant Grove Restaurant – Inside park",
    "Rather Be – Clean Bandit",
    "seki0",
  ],
  [
    "Pinnacles",
    "CA",
    56,
    306,
    "High Peaks",
    "The Inn at the Pinnacles – Soledad, CA",
    "Back On 74 – Jungle",
    "pinn3",
  ],
  [
    "Redwood",
    "CA",
    39,
    185,
    "Lady Bird Johnson Grove",
    "The Historic Requa Inn – Klamath, CA",
    "I Know You – Faye Webster",
    "redw0",
  ],
  [
    "Sequoia",
    "CA",
    99,
    317,
    "Congress Trail",
    "The Peaks Restaurant – Inside park",
    "Who Knows – Daniel Caesar",
    "seki3",
  ],
  [
    "Yosemite",
    "CA",
    91,
    285,
    "Mist Trail",
    "Curry Village Pizza Deck – Inside park",
    "Dog Days Are Over – Florence + The Machine",
    "yose0",
  ],
  [
    "Glacier",
    "MT",
    240,
    60,
    "Highline Trail",
    "Two Sisters Cafe – Babb, MT",
    "A Cold Sunday – Lil Yachty",
    "glac4",
  ],
  [
    "Yellowstone",
    "WY",
    275,
    161,
    "Fairy Falls",
    "Old Faithful General Store – Inside park",
    "American Boy – Estelle",
    "yell4",
  ],
  [
    "Grand Teton",
    "WY",
    269,
    180,
    "Taggart Lake",
    "Dornan's Pizza & Pasta Company – Moose, WY",
    "Stick Season – Noah Kahan",
    "grte1",
  ],
  [
    "Great Basin",
    "NV",
    190,
    278,
    "Bristlecone Pine Trail",
    "Sugar, Salt & Malt – Baker, NV",
    "My Way – Calvin Harris",
    "grba0",
  ],
  [
    "Arches",
    "UT",
    270,
    297,
    "Delicate Arch",
    "Sweet Cravings Bakery + Bistro – Moab, UT",
    "Gold – Kiiara",
    "arch0",
  ],
  [
    "Bryce Canyon",
    "UT",
    221,
    316,
    "Navajo Loop",
    "Bryce Canyon Pines Restaurant – Bryce Canyon, UT",
    "Melting – Kali Uchis",
    "brca0",
  ],
  [
    "Canyonlands",
    "UT",
    263,
    309,
    "Mesa Arch Trail",
    "The Broken Oar – Moab, UT",
    "drive ME crazy! – Lil Yachty",
    "cany1",
  ],
  [
    "Zion",
    "UT",
    205,
    321,
    "Watchman Trail",
    "Oscar's Cafe – Springdale, UT",
    "Free Your Mind – Prospa",
    "zion0",
  ],
  [
    "Mount Rainier",
    "WA",
    110,
    73,
    "Skyline Trail",
    "Paradise Inn Dining Room – Inside park",
    "From The Start – Laufey",
    "mora5",
  ],
  [
    "North Cascades",
    "WA",
    129,
    34,
    "Cascade Pass",
    "Stehekin Pastry Company – Stehekin, WA",
    "deep in it – berlioz",
    "noca4",
  ],
  [
    "Olympic",
    "WA",
    88,
    44,
    "Hall of Mosses",
    "Creekside Restaurant at Kalaloch Lodge – Inside park",
    "Raindance – Dave & Tems",
    "olym3",
  ],
  [
    "Great Smoky Mountains",
    "TN / NC",
    741,
    372,
    "Alum Cave",
    "Pancake Pantry – Gatlinburg, TN",
    "Piano Man – Billy Joel",
    "grsm5",
  ],
];

let current = 0;
const motion = () => (reduced.matches ? "instant" : "smooth");
function visit() {
  parksHeading.focus({ preventScroll: true });
  atlas.scrollIntoView({ behavior: motion() });
}
function choose(i) {
  current = (i + parks.length) % parks.length;
  const [name, state, x, y, hike, food, song, photo] = parks[current];
  const items = [hike, food, song];
  note.style.setProperty("--landscape", "url(./parks/" + photo + ".webp)");
  counter.textContent =
    String(current + 1).padStart(2, "0") + " / 19  ·  " + state;
  const openingNote = note.hidden;
  if (openingNote) returnFocus = document.activeElement;
  note.hidden = false;
  park.selectedIndex = current;
  entries.innerHTML = items
    .map(
      (item, j) =>
        "<p><small>" +
        ["Hike", "Food stop", "On repeat"][j] +
        "</small>" +
        item +
        "</p>",
    )
    .join("");
  positionNote();
  if (openingNote) park.focus({ preventScroll: true });
  pins.forEach((pin, j) => pin.setAttribute("aria-pressed", current === j));
}
let returnFocus;
browse.onclick = () => choose(current);
const pins = parks.map(([name, state, x, y], i) => {
  park.add(new Option(name));
  const pin = document.createElement("button");
  pin.title = name;
  pin.setAttribute("aria-label", name);
  pin.onclick = () => {
    choose(i);
    land.classList.add("mapped");
  };
  land.append(pin);
  return pin;
});
park.onchange = () => choose(park.selectedIndex);
dismiss.onclick = () => {
  if (note.hidden) return;
  const restore = note.contains(document.activeElement);
  note.hidden = true;
  if (restore) returnFocus?.focus({ preventScroll: true });
  pins.forEach((p) => p.setAttribute("aria-pressed", "false"));
};
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") dismiss.click();
});
land.onclick = (e) => {
  if (!e.target.closest("button")) dismiss.click();
};
function positionNote() {
  if (note.hidden) return;
  const { width, height } = land.getBoundingClientRect();
  const x = (width * parks[current][2]) / 1000,
    y = (height * parks[current][3]) / 640;
  const w = note.offsetWidth,
    h = note.offsetHeight;
  note.style.left =
    Math.max(0, Math.min(width - w, x > width / 2 ? x - w - 16 : x + 16)) +
    "px";
  note.style.top =
    (width < 510
      ? y > height / 2
        ? y - h - 14
        : y + 14
      : Math.max(0, Math.min(height - h, y - h / 2))) + "px";
}
addEventListener("resize", positionNote);

// The grid and the map share a single set of buttons.
function positionPins() {
  const footer=document.querySelector("footer")
  if(room===0&&!reduced.matches){
    const start=figure.offsetTop+figure.offsetWidth/2
    const progress=Math.min(1,scrollY/Math.max(180,start*.82))
    const eased=progress*progress*(3-2*progress)
    const dx=innerWidth/2-figure.offsetLeft-figure.offsetWidth/2
    const dy=footer.offsetTop-start-72
    const scale=1+eased*(110/figure.offsetWidth-1)
    figure.style.transform='translate('+dx*eased+'px,'+dy*eased+'px) scale('+scale+')'
    canvas.style.transform='rotate('+eased*65+'deg)'
    hint.style.opacity=Math.max(0,1-progress*5)
  }else{
    figure.style.transform=canvas.style.transform=hint.style.opacity=""
  }
  if(room!==2)return;
  const source = canvas.getBoundingClientRect(),
    dest = land.getBoundingClientRect();
  const end = Math.max(
    1,
    Math.min(
      document.documentElement.scrollHeight - innerHeight,
      atlas.offsetTop,
    ),
  );
  const begin = Math.min(
    end * 0.55,
    Math.max(0, source.top + scrollY + source.height - innerHeight),
  );
  let p = Math.min(
    1,
    Math.max(0, (scrollY - begin) / Math.max(1, end - begin)),
  );
  if (reduced.matches) p = p > 0.5 ? 1 : 0;
  const u = p * p * (3 - 2 * p),
    a = Math.cos(room === 2 ? t : turns[2]);
  const traveling = room === 2;
  const ready = p > 0.965;
  const fadeOut = traveling ? Math.max(0, 1 - p * 4) : 1;
  document.querySelector("footer").style.opacity = fadeOut;
  document.querySelector("footer").inert = fadeOut === 0;
  figure.style.opacity = fadeOut;
  for (const el of atlas.querySelectorAll(":scope > :is(small,h2,p)"))
    el.style.opacity = traveling ? Math.max(0, 4 * p - 3) : 1;
  land.inert = !ready;
  land.classList.toggle("mapped", ready);
  if (!ready && !note.hidden) dismiss.click();
  land.querySelector("svg").style.opacity = Math.max(0, 2 * u - 1);
  const size = source.width / 700;
  const fade = traveling ? 1 : Math.min(1, u * 2);
  pins.forEach((pin, i) => {
    let x =
      source.left +
      source.width / 2 +
      ((i % 5) - (i >= 15 ? 1.5 : 2)) * (91 + 29 * a) * size;
    let y =
      source.top +
      source.height / 2 +
      (Math.floor(i / 5) - 1.5) * (105 - 35 * a) * size;
    if (!traveling) {
      x = dest.left + dest.width * (0.25 + (i % 5) * 0.1);
      y = dest.top + dest.height * (0.18 + Math.floor(i / 5) * 0.16);
    }
    const targetX = (dest.width * parks[i][2]) / 1000,
      targetY = (dest.height * parks[i][3]) / 640;
    Object.assign(pin.style, {
      left: (x - dest.left) * (1 - u) + targetX * u + "px",
      top: (y - dest.top) * (1 - u) + targetY * u + "px",
      width: (1 - u) * 52 * size + u * Math.max(9, dest.width * 0.016) + "px",
      opacity: fade,
      pointerEvents: ready ? "auto" : "none",
    });
    pin.tabIndex = ready ? 0 : -1;
  });
}
let nextFrame;
function follow() {
  if (!nextFrame)
    nextFrame = requestAnimationFrame(() => {
      nextFrame = 0;
      positionPins();
      if (stage.getAnimations().length) follow();
    });
}
addEventListener("scroll", follow, { passive: true });
addEventListener("resize", follow);
replay.onclick = () => {
  dismiss.click();
  if (room !== 2) selectRoom(2);
  backToGallery();
};
function backToGallery() {
  titleText.focus({ preventScroll: true });
  scrollTo({ top: 0, behavior: motion() });
}
selectRoom(location.hash==="#atlas"?2:0);
positionPins();

document.getElementById("aboutButton").onclick = function () {
  if(room!==0)selectRoom(0);jobs.open=true;goTo(experience);
};
document.getElementById("parksButton").onclick = function () {
  goRoom(2);
};
document.getElementById("workButton").onclick = function () {
  openIndex();
};
document.getElementById("fieldNotes").onclick = function () {
  visit();
};
document.getElementById("previousExhibit").onclick = function () {
  selectRoom(room + 1);
};
document.getElementById("nextExhibit").onclick = function () {
  selectRoom(room - 1);
};
document.getElementById("previousPark").onclick = function () {
  choose(current - 1);
};
document.getElementById("nextPark").onclick = function () {
  choose(current + 1);
};
document.getElementById("returnToGallery").onclick = function () {
  backToGallery();
};

topLink.onclick=backToGallery
document.querySelectorAll(".index>button").forEach((b,i)=>b.onclick=()=>{goRoom(1);if(!i)openWork(2);else goTo(workHeading)})

// Keep the pupil inside the iris, including at the corners of the screen.
const eye = pupil.ownerSVGElement;
function resetEye(){pupil.removeAttribute("transform")}
document.addEventListener("pointermove",event=>{
 if(event.pointerType!=="mouse"||reduced.matches)return resetEye()
 const box=eye.getBoundingClientRect()
 const dx=event.clientX-box.left-box.width/2,dy=event.clientY-box.top-box.height/2
 const scale=4/Math.max(60,Math.hypot(dx,dy))
 pupil.setAttribute("transform","translate("+dx*scale+" "+dy*scale+")")
})
document.documentElement.addEventListener("pointerleave",resetEye)
reduced.addEventListener("change",resetEye)
wipe.oninput=()=>lumnus.style.setProperty('--cut',100-wipe.value+'%')
sampleState.onchange=()=>{
 variant.disabled=sampleState.value==='Disabled'
 variant.classList.toggle("outline",sampleState.value==='Outline')
}
variant.onclick=()=>sampleState.focus()
const folders={
 "Fieldwork":["Field safety checklist","Equipment request"],
 "Communications":["Newsletter template","Photo guidelines"],
 "Onboarding":["First week guide","Account setup"],
 "Research":["Data dictionary","Study plan"]
}
for(const [category,files] of Object.entries(folders)){
 const folder=document.createElement("details")
 const heading=document.createElement("summary")
 heading.textContent=category
 folder.append(heading)
 for(const file of files){
 const item=document.createElement("button")
 item.textContent=file
 item.onclick=()=>result.textContent=file==="Field safety checklist"?"Found it! Fieldwork → Field safety checklist":"You opened "+file+". Try Fieldwork for the checklist."
 folder.append(item)
 }
 tree.append(folder)
}
const archive=[...document.querySelector('.index').children].slice(1).concat(gamescope)
const categories=['Product Research','Product Engineering','Product Data Research','Product Engineering','Data Product','Research Data','Engineering Product','Product Engineering Data']
function filterProjects(category){
 archive.forEach((entry,i)=>entry.hidden=category!=='All'&&!categories[i].includes(category))
 Array.from(filters.children).forEach(btn=>btn.setAttribute('aria-pressed',btn.textContent===category))
}
for(const category of ['All','Engineering','Product','Data','Research']){
 const button=document.createElement('button')
 button.textContent=category
 button.onclick=()=>filterProjects(category)
 filters.append(button)
}
filterProjects('All')
function openIndex(id){
 if(room!==0)selectRoom(0)
 filterProjects('All')
 if(!id)return goTo(indexHeading)
 const detail=document.getElementById(id)
 detail.open=true
 goTo(detail.querySelector('summary'))
}
allWork.onclick=()=>openIndex()
document.querySelectorAll('[data-case]').forEach(b=>b.onclick=()=>openIndex(b.dataset.case))
const evidence={
 Python:[7,2,5],SQL:[7,2,4],Tableau:[2],JavaScript:[3,6],TypeScript:[1,4],React:[1,4],"REST APIs":[0],"GitHub Actions":[4,6],"Machine learning":[5]
}
for(const [skill,ids] of Object.entries(evidence)){
 const button=document.createElement('button')
 button.textContent=skill
 button.onclick=()=>{
 Array.from(constellation.children).forEach(b=>b.setAttribute('aria-pressed',b===button))
 examples.textContent=ids.map(i=>archive[i].querySelector('span').textContent).join('  ·  ')
 }
 constellation.append(button)
}
constellation.firstChild.click()

function ringIndex(e){
 const rect=canvas.getBoundingClientRect()
 const radius=Math.hypot(e.clientX-rect.left-rect.width/2,e.clientY-rect.top-rect.height/2)/(rect.width/2)
 return radius>.97?null:radius<.33?0:radius<.67?1:2
}
canvas.addEventListener("pointermove",e=>{
 if(room||e.pointerType!=="mouse"||reduced.matches)return
 const ring=ringIndex(e)
 hint.textContent=ring===null?rooms[0][4]:["Research · Cornell Lab ↗","Design · Lumnus ↗","Data · Gaming markets ↗"][ring]
 figure.style.setProperty("--ring",ring===null?"0%":[32,65,95][ring]+"%")
})
canvas.addEventListener("pointerleave",()=>{figure.style.setProperty("--ring","0%");if(!room&&!reduced.matches)hint.textContent=rooms[0][4]})
const rankings=[["Keyword",.570,19.46],["BM25",.431,.23],["MiniLM",.297,1.98],["Rank fusion",.384,2.26],["Cross-encoder",.509,236.67]]
function compareSpeed(speed){
 readout.textContent=speed?"Warm p95 latency in milliseconds, lower is better. BM25 was fastest in this local test.":"Ranking quality (nDCG@10), higher is better. The score rewards putting known matches near the top."
 toggleMetric.textContent=speed?"Compare quality →":"Compare speed →"
 scores.replaceChildren()
 for(const [name,quality,ms] of rankings){
 const line=document.createElement("div")
 line.innerHTML='<span>'+name+'</span><meter min="0" max="'+(speed?240:1)+'" value="'+(speed?ms:quality)+'" aria-label="'+name+'"></meter><span>'+(speed?ms.toFixed(2):quality.toFixed(3))+'</span>'
 scores.append(line)
 }
 toggleMetric.onclick=()=>compareSpeed(!speed)
}
compareSpeed(false)

featured.onclick=()=>goRoom(1)

// Leave a quieter area for reading the project archive.
function adjustPaper(){
 document.body.style.setProperty("--paper-ink",Math.max(.015,.16-.145*scrollY/Math.max(1,innerHeight*.68)))
}
adjustPaper()
window.addEventListener("scroll",adjustPaper,{passive:true})

skillsLink.onclick=()=>{toolshelf.open=true;goTo(skillTitle)}
const brand=document.querySelector("header strong")
const homeButton=document.createElement("button")
homeButton.className="return"
homeButton.setAttribute("aria-label","Return to Ways of Seeing")
homeButton.onclick=()=>goRoom(0)
homeButton.append(...brand.childNodes)
brand.append(homeButton)
homeButton.disabled=room===0
