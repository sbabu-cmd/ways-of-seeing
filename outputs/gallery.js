const rooms = [
  [
    "Kaleidoscope",
    "Ways of <br>Seeing",
    "I’m Sanmita. I study cognitive science with a minor in computer science at UC San Diego.",
    "Meet me",
    matchMedia("(pointer: coarse)").matches
      ? "Drag to twist"
      : "Hover to twist · drag on touch",
    "About me",
    "I like figuring out where people lose time, then building tools to give some of it back.",
    "Away from my laptop, I’m usually listening to music, trying a new recipe or planning a hike.",
  ],
  [
    "Closure",
    "In the <br>gaps",
    "Can you see the triangle? Your mind fills in edges I never drew. Press any circle to break the illusion and uncover a project.",
    "Selected work",
    "Pick a circle · press again to reset",
    "Selected work",
    "<b>01 / CORNELL LAB OF ORNITHOLOGY · LEVELSHIFT</b><br>I organized a knowledge hub across 14 centers. Searches that took over 15 minutes now take under two.",
    "<b>02 / UC SAN DIEGO</b><br>I automated peer review grading, bringing a one-hour batch down to 15 minutes.",
    "<b>03 / GAMING MARKET INTELLIGENCE</b><br>I used Python, SQL and Tableau to explore how game genre preferences vary across markets.",
  ],
  [
    "Proximity",
    "On the <br>move",
    "Thirty dots for roughly thirty U.S. national parks I’ve visited. Drag to regroup them, then scroll down to see where they land.",
    "Map the dots",
    "Drag sideways to regroup the dots",
    "Field notes",
    "I like to explore a place on foot. I’ve visited around 30 national parks across the U.S., and I could map my California hikes from memory.",
    "I’d draw a second map for food. I love finding places to eat when I travel and exploring different cuisines in my own kitchen. Then there’s the soundtrack. Music comes with me everywhere.",
  ],
];
const canvas = document.querySelector("canvas"),
  ctx = canvas.getContext("2d"),
  dialog = document.querySelector("dialog");
let room = 0,
  t = 0,
  start;
function show(i) {
  let [, , , , , heading, ...notes] = rooms[i];
  dialog.querySelector("section").innerHTML =
    '<h2 id="dialogTitle">' +
    heading +
    "</h2>" +
    notes.map((x) => "<p>" + x + "</p>").join("") +
    '<a href="https://github.com/sbabu-cmd">GitHub ↗</a>';
  dialog.showModal();
}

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
    "Follow thirty dots to a map of national parks.",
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
  btn.innerHTML = name;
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
      "Switch thirty dots between rows and columns",
    ][room],
  );
  canvas.setAttribute("aria-describedby", "hint");
  desc.textContent = text;
  hint.textContent =
    reduced.matches && !room ? "Tap or press Space to turn" : instruction;
  more.innerHTML = action + (room === 2 ? " ↓" : " ↗");
  more.onclick = room === 2 ? visit : () => show(room);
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
    ["Cornell Lab", "UC San Diego", "Gaming markets"][i],
  );
  b.onclick = () => openWork(active === i ? -1 : i);
  figure.append(b);
  return b;
});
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
      rooms[1][6 + i].split("<br>")[1] +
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
    t += room === 2 ? Math.PI : 1;
    draw();
  }
};
document.onkeydown = (e) => {
  if (
    dialog.open ||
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
    "Yosemite",
    "CA",
    91,
    285,
    "Mist Trail",
    "The Mountain Room",
    "Pink + White · Frank Ocean",
  ],
  [
    "Joshua Tree",
    "CA",
    133,
    385,
    "Hidden Valley",
    "Crossroads Cafe",
    "Space Song · Beach House",
  ],
  [
    "Redwood",
    "CA",
    39,
    185,
    "Lady Bird Johnson Grove",
    "The Lighthouse Grill",
    "Holocene · Bon Iver",
  ],
  [
    "Death Valley",
    "CA",
    133,
    327,
    "Golden Canyon",
    "The Last Kind Words Saloon",
    "Nights · Frank Ocean",
  ],
  [
    "Pinnacles",
    "CA",
    56,
    306,
    "High Peaks",
    "The 19th Hole",
    "California · Joni Mitchell",
  ],
  [
    "Channel Islands",
    "CA",
    68,
    369,
    "Cavern Point",
    "Spencer Makenzie’s",
    "Ocean Eyes · Billie Eilish",
  ],
  [
    "Crater Lake",
    "OR",
    80,
    158,
    "Watchman Peak",
    "Beckie’s Cafe",
    "Blue · Joni Mitchell",
  ],
  [
    "Olympic",
    "WA",
    88,
    44,
    "Hall of Mosses",
    "Next Door Gastropub",
    "Roslyn · Bon Iver & St. Vincent",
  ],
  [
    "Mount Rainier",
    "WA",
    110,
    73,
    "Skyline Trail",
    "Wildberry Restaurant",
    "Bloom · The Paper Kites",
  ],
  [
    "Glacier",
    "MT",
    240,
    60,
    "Highline Trail",
    "Park Cafe",
    "Alaska · Maggie Rogers",
  ],
  [
    "Yellowstone",
    "WY",
    275,
    161,
    "Fairy Falls",
    "Old Faithful Inn",
    "Yellow · Coldplay",
  ],
  [
    "Grand Teton",
    "WY",
    269,
    180,
    "Taggart Lake",
    "Persephone Bakery",
    "Sweet Disposition · The Temper Trap",
  ],
  [
    "Zion",
    "UT",
    205,
    321,
    "Watchman Trail",
    "Oscar’s Cafe",
    "Ivy · Frank Ocean",
  ],
  [
    "Arches",
    "UT",
    270,
    297,
    "Delicate Arch",
    "Moab Diner",
    "Sunset Lover · Petit Biscuit",
  ],
  [
    "Capitol Reef",
    "UT",
    240,
    305,
    "Hickman Bridge",
    "Gifford House",
    "Orange Sky · Alexi Murdoch",
  ],
  [
    "Grand Canyon",
    "AZ",
    215,
    351,
    "Rim Trail",
    "El Tovar Dining Room",
    "Golden Hour · Kacey Musgraves",
  ],
  [
    "Saguaro",
    "AZ",
    228,
    444,
    "Freeman Homestead",
    "El Charro Café",
    "The Less I Know the Better · Tame Impala",
  ],
  [
    "Rocky Mountain",
    "CO",
    343,
    268,
    "Emerald Lake",
    "The Egg of Estes",
    "Mountain Sound · Of Monsters and Men",
  ],
  [
    "Great Sand Dunes",
    "CO",
    340,
    329,
    "High Dune",
    "The Rubi Slipper",
    "Dreams · Fleetwood Mac",
  ],
  [
    "White Sands",
    "NM",
    315,
    441,
    "Dune Life Nature Trail",
    "Hi-D-Ho Drive In",
    "White Ferrari · Frank Ocean",
  ],
  [
    "Big Bend",
    "TX",
    365,
    528,
    "Santa Elena Canyon",
    "Starlight Theatre",
    "Texas Sun · Khruangbin & Leon Bridges",
  ],
  [
    "Badlands",
    "SD",
    405,
    195,
    "Notch Trail",
    "Wall Drug Café",
    "Road to Nowhere · Talking Heads",
  ],
  [
    "Voyageurs",
    "MN",
    558,
    89,
    "Blind Ash Bay",
    "The Chocolate Moose",
    "Northern Sky · Nick Drake",
  ],
  [
    "Indiana Dunes",
    "IN",
    663,
    240,
    "Cowles Bog",
    "Third Coast Spice Cafe",
    "Chicago · Sufjan Stevens",
  ],
  [
    "Mammoth Cave",
    "KY",
    689,
    341,
    "Cedar Sink",
    "The Green River Grill",
    "Fade Into You · Mazzy Star",
  ],
  [
    "Great Smoky Mountains",
    "TN / NC",
    741,
    372,
    "Alum Cave",
    "Pancake Pantry",
    "Myth · Beach House",
  ],
  [
    "Shenandoah",
    "VA",
    820,
    290,
    "Stony Man",
    "Skyland Dining Room",
    "Virginia Moon · Foo Fighters",
  ],
  [
    "Acadia",
    "ME",
    958,
    119,
    "Ocean Path",
    "Jordan Pond House",
    "Maine · Noah Kahan",
  ],
  [
    "Everglades",
    "FL",
    827,
    596,
    "Anhinga Trail",
    "Robert Is Here",
    "Pink Matter · Frank Ocean",
  ],
  [
    "Congaree",
    "SC",
    797,
    406,
    "Boardwalk Loop",
    "The War Mouth",
    "River · Leon Bridges",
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
  const [name, state, x, y, ...items] = parks[current];
  counter.textContent =
    String(current + 1).padStart(2, "0") + " / 30  ·  " + state;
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
      source.left + source.width / 2 + ((i % 6) - 2.5) * (91 + 29 * a) * size;
    let y =
      source.top +
      source.height / 2 +
      (Math.floor(i / 6) - 2) * (105 - 35 * a) * size;
    if (!traveling) {
      x = dest.left + dest.width * (0.25 + (i % 6) * 0.1);
      y = dest.top + dest.height * (0.18 + Math.floor(i / 6) * 0.16);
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
selectRoom(0);
positionPins();

document.getElementById("aboutButton").onclick = function () {
  show(0);
};
document.getElementById("parksButton").onclick = function () {
  visit();
};
document.getElementById("workButton").onclick = function () {
  show(1);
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
document.getElementById("closeDialog").onclick = function () {
  this.parentNode.close();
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
