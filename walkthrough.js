const absorptionRoutes = [
  { color: glucoseColor, label: "เลือดจากลำไส้ไปตับ", cargo: "กลูโคส + กรดอะมิโน", destination: { organ: "liver" }, points: [[223, 351], [202, 329], [186, 300], [159, 273]],
    detail: "กลูโคสและกรดอะมิโนเข้าสู่หลอดเลือดฝอยในผนังลำไส้เล็ก เลือดส่วนนี้เดินทางไปตับผ่านหลอดเลือดดำพอร์ทัล",
  },
  { color: "#4b78b8", label: "เข้าสู่ระบบน้ำเหลือง", cargo: "อนุภาคไขมัน", destination: { name: "ระบบน้ำเหลือง" }, points: [[177, 378], [140, 370], [118, 360]],
    detail: "เซลล์ผนังลำไส้เล็กนำกรดไขมันสายยาวส่วนใหญ่มาประกอบเป็นไตรกลีเซอไรด์ แล้วบรรจุในอนุภาคไขมันที่เรียกว่าไคโลไมครอน (chylomicron) อนุภาคเหล่านี้เข้าหลอดน้ำเหลืองในผนังลำไส้ ก่อนที่น้ำเหลืองจะไหลเข้าสู่หลอดเลือดดำ",
  },
];

const digestionStages = [
  {
    organ: "mouth", short: "ปาก", title: "เคี้ยวอาหารที่ปาก", duration: 3400, color: "#d9953c",
    description: "ฟันบดอาหารให้เป็นชิ้นเล็ก น้ำลายทำให้อาหารกลืนง่ายและเริ่มย่อยแป้ง",
    points: [[109, 121], [134, 109], [159, 113], [182, 125], [200, 127], [197, 134], [200, 140]],
  },
  {
    organ: "esophagus", short: "หลอดอาหาร", title: "กลืนผ่านหลอดอาหาร", duration: 3000, color: "#e3a052",
    description: "กล้ามเนื้อหลอดอาหารบีบตัวเป็นระลอกเพื่อดันอาหารลงสู่กระเพาะ",
    points: [[200, 140], [199, 159], [200, 181], [200, 206], [200, 233], [203, 253], [213, 266], [228, 273]],
  },
  {
    organ: "stomach", short: "กระเพาะ", title: "คลุกและย่อยในกระเพาะ", duration: 4100, color: "#ed9c45",
    description: "กระเพาะคลุกอาหารกับกรดและเอนไซม์เพื่อเริ่มย่อยโปรตีน แล้วส่งอาหารกึ่งเหลวไปยังลำไส้เล็กทีละน้อย",
    points: [[228, 273], [242, 264], [256, 269], [263, 283], [254, 294], [240, 299], [229, 309], [226, 312]],
  },
  {
    organ: "small-intestine", short: "ย่อยต่อ", title: "ย่อยต่อในลำไส้เล็กส่วนต้น", duration: 3900, color: "#efae55",
    description: "น้ำดีที่ตับสร้างช่วยกระจายไขมันเป็นหยดเล็ก ๆ ให้ไลเปสจากตับอ่อนย่อยได้ง่ายขึ้น เอนไซม์จากตับอ่อนและผนังลำไส้ยังช่วยย่อยแป้งและโปรตีน",
    points: [[226, 312], [214, 317], [199, 321], [181, 325], [169, 334], [166, 345]],
  },
  {
    organ: "small-intestine", short: "ดูดซึม", title: "ดูดซึมสารอาหาร", duration: 5200, color: "#edbc61",
    description: "กลูโคสและกรดอะมิโนเข้าสู่เลือดที่ไหลไปตับ ส่วนกรดไขมันสายยาวส่วนใหญ่เดินทางในอนุภาคไขมันผ่านน้ำเหลืองก่อนเข้าสู่เลือด",
    points: [[166, 345], [185, 342], [210, 343], [231, 350], [229, 360], [213, 365], [190, 363], [172, 359], [164, 365], [175, 376], [195, 382], [217, 380], [231, 379], [233, 389], [218, 399], [198, 399], [182, 391], [165, 392], [149, 402], [144, 405]],
    routes: absorptionRoutes,
  },
  {
    organ: "colon", short: "ลำไส้ใหญ่", title: "ลำไส้ใหญ่ดูดน้ำกลับ", duration: 4800, color: "#b98158",
    description: "ลำไส้ใหญ่ดูดน้ำกลับจากกากอาหาร ส่วนที่เหลือค่อย ๆ รวมตัวเป็นอุจจาระ",
    points: [[144, 405], [137, 393], [136, 381], [138, 364], [140, 342], [147, 330], [169, 329], [198, 331], [227, 329], [247, 330], [258, 338], [261, 362], [262, 383], [261, 401], [250, 410], [234, 414], [218, 415]],
  },
  {
    organ: "rectum", short: "ขับถ่าย", title: "ขับถ่ายทางทวารหนัก", duration: 3300, color: "#916553",
    description: "ไส้ตรงเก็บอุจจาระไว้ชั่วคราว แล้วขับออกทางทวารหนักเมื่อถึงเวลาขับถ่าย",
    points: [[218, 415], [207, 421], [201, 430], [200, 441], [200, 453], [200, 476]],
  },
];

const lessons = {
  digest: {
    title: "อาหารหนึ่งคำไปไหน",
    introTitle: "จากปากถึงทางออก",
    intro: "กดเล่นเพื่อดูว่าอาหารเปลี่ยนไปอย่างไร ร่างกายดูดซึมอะไร และกากอาหารออกทางไหน",
    playLabel: "กินอาหารและเริ่มย่อย",
    endTitle: "ครบเส้นทางการย่อยแล้ว",
    end: "สารอาหารที่ดูดซึมแล้วถูกส่งไปให้ร่างกายใช้ ส่วนที่เหลือออกจากร่างกายเป็นอุจจาระ",
    stages: digestionStages,
  },
  energy: energyLesson,
  waste: wasteLesson,
  journey: bodyJourney(digestionStages),
  ...weightLessons,
};

const animation = anatomyContext(document.querySelector("#lesson-animation"));
const player = document.querySelector(".lesson-player");
const playerTitle = document.querySelector("#lesson-title");
const explorer = document.querySelector(".explorer");
const issuesOverview = document.querySelector("#issues-overview");
const lessonLinks = [...document.querySelectorAll("[data-lesson]")];
const impactNavigation = document.querySelector("#impact-navigation");
const weightNavigation = document.querySelector("#weight-navigation");
const play = document.querySelector("#lesson-play");
const playLabel = document.querySelector("#play-label");
const reset = document.querySelector("#lesson-reset");
const automaticControls = document.querySelector("#automatic-controls");
const guideNavigation = document.querySelector("#guide-navigation");
const guidePosition = document.querySelector("#guide-position");
const guidePrevious = document.querySelector("#guide-previous");
const guideNext = document.querySelector("#guide-next");
const guideReplay = document.querySelector("#guide-replay");
const guideMap = document.querySelector("#guide-map");
const detailsMap = document.querySelector("#details-map");
const detailsPanel = details.name.closest("section");
const guideProcess = document.querySelector("#guide-process");
const energyBalance = document.querySelector("#energy-balance");
const energyBalanceLabel = document.querySelector("#energy-balance-label");
const energyIn = document.querySelector("#energy-in");
const energyOut = document.querySelector("#energy-out");
const stageList = document.querySelector("#stage-list");
const stageTitle = document.querySelector("#stage-title");
const stageDescription = document.querySelector("#stage-description");
const flowKey = document.querySelector("#flow-key");
const routeDestinations = document.querySelector("#route-destinations");
const routeCargo = document.querySelector("#route-cargo");
const imagePlane = routeCargo.parentElement;
const diagram = document.querySelector("#diagram");
const diagramViews = [...document.querySelectorAll("[data-diagram-view]")];
const zoomOut = document.querySelector("#diagram-zoom-out");
const zoomIn = document.querySelector("#diagram-zoom-in");
const minDiagramScale = 0.5;
const maxDiagramScale = 4;
const diagramGutter = 64;
const organRelay = document.querySelector("#organ-relay");
const figure = document.querySelector(".anatomy");
const lessMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

let activeLesson;
let stages;
let totalTime;
let stepButtons;
let elapsed = 0;
let lastFrameTime = 0;
let nextFrame = 0;
let currentStageIndex = -1;
let guideIndex = 0;
let state = "ready";
const organRoles = new Map();
let cargoLabels = [];
let destinationLabels = [];
let protectedOrgans = new Set();
let labelMask = () => 0;
let diagramView = "focus";
let diagramStage;
let explanationTrigger;
let manualCamera;
let diagramDrag;
const diagramTouches = new Map();
let ignoreDiagramClick = false;

function measurePath(points) {
  const distances = [0];
  for (let index = 1; index < points.length; index += 1) {
    const [x, y] = points[index];
    const [previousX, previousY] = points[index - 1];
    distances.push(distances[index - 1] + Math.hypot(x - previousX, y - previousY));
  }
  return distances;
}

function prepareStages(story) {
  const views = story.stages.flatMap((stage, stepIndex) => {
    if (!stage.parts) return [{ ...stage, stepIndex }];
    return stage.parts.map((part, partIndex) => ({ ...stage, ...part, stepIndex, partIndex }));
  });
  let time = 0;
  return views.map((stage) => {
    const start = time;
    const duration = story.chapters ? Math.max(5000, stage.duration || 0) : stage.duration;
    time += duration;
    return {
      ...stage,
      duration,
      start,
      end: time,
      distances: stage.points && measurePath(stage.points),
      routes: (stage.routes || []).map((route) => ({ ...route, distances: measurePath(route.points) })),
    };
  });
}

function createSteps() {
  return stages.map((stage) => {
    const item = document.createElement("li");
    const button = document.createElement("button");
    button.type = "button";
    button.setAttribute("aria-label", stage.title);
    button.textContent = stage.short;
    button.addEventListener("click", () => {
      stopFrame();
      elapsed = stage.start + stage.duration * 0.55;
      activateWalkthrough();
      setPlayback("paused");
      render();
    });
    item.append(button);
    stageList.append(item);
    return button;
  });
}

function createChapters(chapters) {
  return chapters.map((chapter) => {
    const item = document.createElement("li");
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = chapter.label;
    const firstView = stages.findIndex((stage) => stage.stepIndex === chapter.at);
    button.addEventListener("click", () => goToGuideStep(firstView));
    item.append(button);
    stageList.append(item);
    return button;
  });
}

function chooseLesson(id, selectFilter = true) {
  activeLesson = id;
  const story = lessons[id];
  player.dataset.topic = id;
  playerTitle.textContent = story.title;
  energyBalance.hidden = !story.balance;
  if (story.balance) {
    const { label, intake, expenditure } = story.balance;
    energyBalanceLabel.textContent = label;
    energyIn.style.width = intake + "%";
    energyOut.style.width = expenditure + "%";
  }
  stageList.hidden = story.chapters?.length === 0;
  automaticControls.hidden = Boolean(story.chapters);
  guideNavigation.hidden = !story.chapters;
  guideReplay.hidden = !story.chapters;
  guideMap.hidden = !story.chapters;
  guideProcess.hidden = !story.chapters;
  stageList.setAttribute("aria-label", story.chapters ? "ข้ามไปยังช่วงของเส้นทาง" : story.title);
  stages = prepareStages(story);
  totalTime = stages.at(-1).end;
  stageList.replaceChildren();
  stepButtons = story.chapters ? createChapters(story.chapters) : createSteps();
  resetStory();
  if (story.chapters) {
    goToGuideStep(0);
  } else if (selectFilter) {
    setSystem(id);
    selectOrgan(organsById.get(defaultOrgans[id]));
  }
}

function showLessonRoute() {
  const id = location.hash.slice(1);
  const issues = id === "issues";
  const overview = id === "food-effects" || id === "food-energy" ? "food-energy"
    : id === "food-nutrition" ? "food-nutrition" : "";
  const scenario = Object.hasOwn(weightLessons, id);
  const impact = scenario ? "food-energy" : overview;
  const lesson = Object.hasOwn(lessons, id) ? id : "journey";
  const explorerWasHidden = explorer.hidden;
  const previousFocus = document.activeElement;
  showFoodOverview(overview);
  issuesOverview.hidden = !issues;
  explorer.hidden = Boolean(overview) || issues;
  impactNavigation.hidden = !impact;
  weightNavigation.hidden = !scenario;
  const selectedLinks = impact ? ["food-effects", impact, id] : [issues ? id : lesson];
  for (const link of lessonLinks) {
    if (selectedLinks.includes(link.dataset.lesson)) link.setAttribute("aria-current", "true");
    else link.removeAttribute("aria-current");
  }
  if (explorer.hidden) stopFrame();
  else if (lesson !== activeLesson || explorerWasHidden) chooseLesson(lesson);

  if (previousFocus?.closest("[hidden]")) {
    const heading = issues ? document.querySelector("#issues-title")
      : overview === "food-energy" ? document.querySelector("#energy-title")
      : overview === "food-nutrition" ? document.querySelector("#nutrition-title") : playerTitle;
    heading.focus();
  }
}

function setPlayback(nextState) {
  state = nextState;
  play.dataset.playback = state;
  playLabel.textContent = {
    ready: lessons[activeLesson].playLabel,
    playing: "หยุดชั่วคราว",
    paused: "เล่นต่อ",
    complete: "เล่นอีกครั้ง",
  }[state];
  reset.hidden = state === "ready";
}

function activateWalkthrough(system = activeLesson) {
  figure.dataset.walkthrough = "true";
  detailsPanel.setAttribute("aria-live", "off");
  if (activeSystem !== system) setSystem(system);
  currentStageIndex = -1;
}

function stopFrame() {
  cancelAnimationFrame(nextFrame);
  nextFrame = 0;
  lastFrameTime = 0;
}

function destinationName(destination) {
  return organsById.get(destination?.organ)?.name ?? destination?.name;
}

function createDiagramLabel(text, accessibleName) {
  const label = document.createElement("button");
  label.type = "button";
  label.className = "route-label";
  label.textContent = text;
  label.setAttribute("aria-controls", "organ-details");
  if (accessibleName) label.setAttribute("aria-label", accessibleName);
  return label;
}

function routeDetails(routes) {
  return [...new Set(routes.map((route) => route.detail))];
}

function openOrganExplanation(organ, control) {
  const arrivals = diagramStage?.routes.filter((route) => route.destination?.organ === organ.id) ?? [];
  const context = arrivals.length ? routeDetails(arrivals) : [];
  if (context.length === 0 && (diagramStage?.organ === organ.id || diagramStage?.relay?.source === organ.id)) {
    context.push(diagramStage.description);
  }
  selectOrgan(organ, context);
  revealExplanation(control);
}

function openRouteExplanation(route, control) {
  const destination = destinationName(route.destination);
  renderDetails({
    group: activeSystem,
    category: route.signal ? "สัญญาณในขั้นนี้" : "สิ่งที่ลูกศรพาไป",
    title: route.cargo ?? route.label,
    location: destination ? "ปลายทาง · " + destination : "",
    intro: route.detail,
  });
  revealExplanation(control);
}

function revealExplanation(control) {
  if (!lessons[activeLesson].chapters && state === "playing") {
    stopFrame();
    setPlayback("paused");
  }
  explanationTrigger = control;
  detailsMap.hidden = false;
  detailsPanel.setAttribute("aria-live", "polite");
  details.name.focus({ preventScroll: true });
  detailsPanel.scrollIntoView({ block: "start", behavior: lessMotion.matches ? "instant" : "smooth" });
}

detailsMap.addEventListener("click", () => {
  const target = explanationTrigger?.isConnected ? explanationTrigger : diagram;
  target.focus({ preventScroll: true });
  target.scrollIntoView({ block: "nearest", behavior: lessMotion.matches ? "instant" : "smooth" });
});

for (const [id, hotspot] of hotspots) {
  hotspot.addEventListener("click", () => openOrganExplanation(organsById.get(id), hotspot));
}

function renderRouteLabels(routes) {
  const labels = new Map(routes.map((route) => [route.label, route]));
  flowKey.replaceChildren(...Array.from(labels, ([label, route]) => {
    const item = document.createElement("span");
    item.textContent = label;
    item.style.setProperty("--flow-color", route.color);
    if (route.signal) item.dataset.signal = "true";
    return item;
  }));
  flowKey.hidden = labels.size === 0;

  const destinations = new Map();
  const labeledOrgans = new Set();
  for (const route of routes) {
    const destination = route.destination;
    if (!destination) continue;
    const organ = organsById.get(destination.organ);
    if (organ) labeledOrgans.add(organ.id);
    const [x, y] = route.points.at(-1);
    const name = destinationName(destination);
    const key = [name, x, y].join(":");
    const existing = destinations.get(key);
    if (existing) {
      existing.routes.push(route);
      continue;
    }
    const side = destination.side ?? organ?.label ?? "left";
    const color = anatomyRoleColors[organRoles.get(organ?.id)] ?? route.color;
    destinations.set(key, { name, organ, x, y, side, color, routeColor: route.color, routes: [route] });
  }
  for (const [id, hotspot] of hotspots) {
    hotspot.toggleAttribute("data-destination-label", labeledOrgans.has(id));
  }
  destinationLabels = Array.from(destinations.values(), ({ name, organ, x, y, side, color, routeColor, routes: arrivals }) => {
    const label = createDiagramLabel(name);
    label.addEventListener("click", () => {
      if (organ) {
        openOrganExplanation(organ, label);
        return;
      }
      renderDetails({
        group: activeSystem,
        category: "ปลายทางของลูกศร",
        title: name,
        intro: routeDetails(arrivals).join(" "),
      });
      revealExplanation(label);
    });
    label.style.setProperty("--route-x", 100 * x / anatomyWidth + "%");
    label.style.setProperty("--route-y", 100 * y / anatomyHeight + "%");
    label.style.setProperty("--destination-color", color);
    label.style.setProperty("--label-line", routeColor);
    return { label, x, y, side };
  });
  routeDestinations.replaceChildren(...destinationLabels.map(({ label }) => label));
  routeDestinations.hidden = destinationLabels.length === 0;
  cargoLabels = routes.map((route) => {
    const entry = document.createElement("div");
    entry.className = "cargo-label";
    entry.style.setProperty("--cargo-color", route.color);
    const text = route.cargo ?? route.label;
    const destination = destinationName(route.destination);
    const label = createDiagramLabel(text, destination ? text + " ไปยัง " + destination : undefined);
    label.addEventListener("click", () => openRouteExplanation(route, label));
    entry.append(label);
    return { route, entry, label };
  });
  routeCargo.replaceChildren(...cargoLabels.map(({ entry }) => entry));
  routeCargo.hidden = cargoLabels.length === 0;
  protectedOrgans = new Set([...organRoles.keys(), ...labeledOrgans]);
  updateLabelMask();
  frameDiagram();
  positionDiagramLabels();
}

function frameDiagram() {
  const focused = Boolean(diagramStage) && diagramView === "focus";
  const closeup = Boolean(diagramStage?.parts);
  diagram.toggleAttribute("data-part-closeup", closeup && (focused || Boolean(manualCamera)));
  diagram.toggleAttribute("data-zoomed", focused || Boolean(manualCamera));
  diagram.toggleAttribute("data-focused", focused);
  for (const button of diagramViews) {
    button.disabled = !diagramStage && button.dataset.diagramView === "focus";
    button.setAttribute("aria-pressed", String(!manualCamera && button.dataset.diagramView === (focused ? "focus" : "full")));
  }
  zoomOut.disabled = Boolean(manualCamera && manualCamera.scale <= minDiagramScale);
  zoomIn.disabled = Boolean(manualCamera && manualCamera.scale >= maxDiagramScale);
  if (manualCamera) {
    const { scale, referenceScale } = manualCamera;
    diagram.style.setProperty("--label-zoom", Math.min(2.25, Math.max(1, scale / referenceScale)));
    placeManualCamera();
    return;
  }
  diagram.style.removeProperty("--label-zoom");
  if (!focused) return;

  const { clientWidth: width, clientHeight: height } = diagram;
  const pathPoints = [...(diagramStage.points || []), ...diagramStage.routes.flatMap(({ points }) => points)];
  const subjects = pathPoints.map(([x, y]) => ({ x, y, left: 9, right: 9, vertical: 9 }));
  for (const id of organRoles.keys()) {
    const { point: [x, y] } = organsById.get(id);
    const hotspot = hotspots.get(id);
    const label = hotspot.querySelector(".hotspot-label");
    const extent = hotspot.hasAttribute("data-destination-label") ? 9 : label.offsetWidth + 23;
    const side = hotspot.dataset.activeSide ?? hotspot.dataset.side;
    subjects.push({ x, y, left: side === "left" ? extent : 9, right: side === "right" ? extent : 9, vertical: 13 });
  }
  for (const { label, x, y, side } of destinationLabels) {
    const extent = label.offsetWidth + 8;
    subjects.push({ x, y, left: side === "right" ? 8 : extent, right: side === "right" ? extent : 8, vertical: label.offsetHeight / 2 });
  }

  const boundsAt = (scale) => ({
    left: Math.min(...subjects.map((point) => point.x * scale - point.left)),
    right: Math.max(...subjects.map((point) => point.x * scale + point.right)),
    top: Math.min(...subjects.map((point) => point.y * scale - point.vertical)),
    bottom: Math.max(...subjects.map((point) => point.y * scale + point.vertical)),
  });
  // Use the largest scale that fits the active routes and their destination labels.
  let lower = 0;
  let upper = Math.min(closeup ? 2.05 : 1.72, width / (closeup ? 245 : 275));
  const inset = width < 480 ? 32 : 52;
  for (let iteration = 0; iteration < 12; iteration += 1) {
    const scale = (lower + upper) / 2;
    const box = boundsAt(scale);
    if (box.right - box.left <= width - inset && box.bottom - box.top <= height - 48) lower = scale;
    else upper = scale;
  }
  const box = boundsAt(lower);
  setDiagramFrame(lower, (width - box.left - box.right) / 2, (height - box.top - box.bottom) / 2);
}

function setDiagramFrame(scale, left, top) {
  diagram.style.setProperty("--camera-width", anatomyWidth * scale + "px");
  diagram.style.setProperty("--camera-left", left + "px");
  diagram.style.setProperty("--camera-top", top + "px");
}

function beginManualCamera() {
  if (manualCamera) return;
  const map = diagram.getBoundingClientRect();
  const plane = imagePlane.getBoundingClientRect();
  const scale = plane.width / anatomyWidth;
  manualCamera = {
    scale,
    referenceScale: scale,
    x: (map.left + map.width / 2 - plane.left) / scale,
    y: (map.top + map.height / 2 - plane.top) / scale,
  };
}

function placeManualCamera() {
  const { clientWidth: width, clientHeight: height } = diagram;
  const { scale, x, y } = manualCamera;
  const constrainOffset = (offset, remaining) => Math.min(
    Math.max(0, remaining) + diagramGutter,
    Math.max(Math.min(0, remaining) - diagramGutter, offset),
  );
  const left = constrainOffset(width / 2 - x * scale, width - anatomyWidth * scale);
  const top = constrainOffset(height / 2 - y * scale, height - anatomyHeight * scale);
  manualCamera.x = (width / 2 - left) / scale;
  manualCamera.y = (height / 2 - top) / scale;
  setDiagramFrame(scale, left, top);
}

function zoomDiagram(multiplier, from, to = from) {
  beginManualCamera();
  const previousScale = manualCamera.scale;
  const scale = Math.min(maxDiagramScale, Math.max(minDiagramScale, previousScale * multiplier));
  if (from) {
    const before = diagram.getBoundingClientRect();
    const anchorX = manualCamera.x + (from.x - before.left - before.width / 2) / previousScale;
    const anchorY = manualCamera.y + (from.y - before.top - before.height / 2) / previousScale;
    // The camera viewport can change height when leaving the full-body view.
    let after = before;
    if (!diagram.hasAttribute("data-zoomed")) {
      diagram.setAttribute("data-zoomed", "");
      after = diagram.getBoundingClientRect();
    }
    manualCamera.x = anchorX - (to.x - after.left - after.width / 2) / scale;
    manualCamera.y = anchorY - (to.y - after.top - after.height / 2) / scale;
  }
  manualCamera.scale = scale;
  frameDiagram();
  positionDiagramLabels();
}

function panDiagram(dx, dy) {
  const alreadyManual = Boolean(manualCamera);
  beginManualCamera();
  manualCamera.x -= dx / manualCamera.scale;
  manualCamera.y -= dy / manualCamera.scale;
  if (alreadyManual) {
    placeManualCamera();
    return;
  }
  frameDiagram();
  positionDiagramLabels();
}

for (const button of diagramViews) {
  button.addEventListener("click", () => {
    manualCamera = undefined;
    diagramView = button.dataset.diagramView;
    frameDiagram();
    positionDiagramLabels();
  });
}
const zoomStep = 1.25;
zoomOut.addEventListener("click", () => zoomDiagram(1 / zoomStep));
zoomIn.addEventListener("click", () => zoomDiagram(zoomStep));

diagram.addEventListener("wheel", (event) => {
  // Browsers can report a trackpad pinch as a wheel event with Control set.
  const { ctrlKey, metaKey, deltaMode, deltaY, clientX, clientY } = event;
  if (metaKey || (!deltaY && !ctrlKey)) return;
  event.preventDefault();
  if (!deltaY) return;
  const units = deltaMode === 1 ? 16 : deltaMode === 2 ? diagram.clientHeight : 1;
  const limit = ctrlKey ? 24 : 120;
  const delta = Math.max(-limit, Math.min(limit, deltaY * units));
  zoomDiagram(Math.exp(-delta / (ctrlKey ? 100 : 340)), { x: clientX, y: clientY });
}, { passive: false });

// Safari exposes the cumulative trackpad scale through its gesture events.
let safariPinchScale = 1;
diagram.addEventListener("gesturestart", (event) => {
  event.preventDefault();
  safariPinchScale = 1;
}, { passive: false });
diagram.addEventListener("gesturechange", (event) => {
  event.preventDefault();
  // Touchscreen pinches are already handled by the pointer listeners.
  if (diagramTouches.size || !Number.isFinite(event.scale) || event.scale <= 0 || event.scale === safariPinchScale) return;
  zoomDiagram(event.scale / safariPinchScale, { x: event.clientX, y: event.clientY });
  safariPinchScale = event.scale;
}, { passive: false });
diagram.addEventListener("gestureend", (event) => event.preventDefault(), { passive: false });

function diagramPinch() {
  const [first, second] = diagramTouches.values();
  return {
    center: { x: (first.x + second.x) / 2, y: (first.y + second.y) / 2 },
    distance: Math.max(1, Math.hypot(first.x - second.x, first.y - second.y)),
  };
}

diagram.addEventListener("pointerdown", (event) => {
  if (event.pointerType === "touch" && diagramTouches.size < 2) {
    diagramTouches.set(event.pointerId, { x: event.clientX, y: event.clientY });
    if (diagramTouches.size === 2) {
      diagramDrag = undefined;
      ignoreDiagramClick = true;
      diagram.dataset.dragging = "";
      for (const id of diagramTouches.keys()) diagram.setPointerCapture(id);
      return;
    }
  }
  if (!event.isPrimary || event.button !== 0) return;
  ignoreDiagramClick = false;
  diagramDrag = { id: event.pointerId, x: event.clientX, y: event.clientY, moving: false };
});
diagram.addEventListener("pointermove", (event) => {
  if (diagramTouches.has(event.pointerId)) {
    const previous = diagramTouches.size === 2 ? diagramPinch() : null;
    diagramTouches.set(event.pointerId, { x: event.clientX, y: event.clientY });
    if (previous) {
      const next = diagramPinch();
      zoomDiagram(next.distance / previous.distance, previous.center, next.center);
      return;
    }
  }
  if (diagramDrag?.id !== event.pointerId) return;
  if (!event.buttons) {
    finishDiagramDrag(event);
    return;
  }
  const dx = event.clientX - diagramDrag.x;
  const dy = event.clientY - diagramDrag.y;
  if (!diagramDrag.moving) {
    if (Math.hypot(dx, dy) < 5) return;
    diagramDrag.moving = true;
    ignoreDiagramClick = true;
    diagram.setPointerCapture(event.pointerId);
    diagram.dataset.dragging = "";
  }
  diagramDrag.x = event.clientX;
  diagramDrag.y = event.clientY;
  panDiagram(dx, dy);
});
function finishDiagramDrag(event) {
  if (diagramTouches.delete(event.pointerId) && diagramTouches.size === 1) {
    // The remaining finger can keep panning without starting a new drag.
    const [id, point] = diagramTouches.entries().next().value;
    diagramDrag = { id, ...point, moving: true };
    return;
  }
  if (diagramDrag?.id !== event.pointerId) return;
  diagramDrag = undefined;
  delete diagram.dataset.dragging;
}
window.addEventListener("pointerup", finishDiagramDrag);
window.addEventListener("pointercancel", finishDiagramDrag);
diagram.addEventListener("lostpointercapture", (event) => {
  if (event.target === diagram) finishDiagramDrag(event);
});
diagram.addEventListener("click", (event) => {
  if (ignoreDiagramClick && event.detail) {
    event.stopPropagation();
    event.preventDefault();
  }
}, true);

const panKeys = {
  ArrowUp: [0, 48],
  ArrowDown: [0, -48],
  ArrowLeft: [48, 0],
  ArrowRight: [-48, 0],
};
diagram.addEventListener("keydown", (event) => {
  if (event.target !== diagram || event.altKey || event.ctrlKey || event.metaKey) return;
  if (Object.hasOwn(panKeys, event.key)) panDiagram(...panKeys[event.key]);
  else if (event.key === "+" || event.key === "=") zoomDiagram(zoomStep);
  else if (event.key === "-") zoomDiagram(1 / zoomStep);
  else return;
  event.preventDefault();
});
diagram.addEventListener("focusin", (event) => {
  if (!manualCamera || !event.target.matches(".hotspot:focus-visible, .route-label:focus-visible")) return;
  const map = diagram.getBoundingClientRect();
  const marker = event.target.getBoundingClientRect();
  const shift = (start, end, low, high) => Math.max(0, low - start) - Math.max(0, end - high);
  panDiagram(shift(marker.left, marker.right, map.left, map.right), shift(marker.top, marker.bottom, map.top, map.bottom));
});

function updateLabelMask() {
  labelMask = organLabelMask(diagramStage ? protectedOrgans : [selected.id]);
}

document.addEventListener("anatomy-selected", () => {
  detailsMap.hidden = true;
  explanationTrigger = undefined;
  if (diagramStage) return;
  updateLabelMask();
  positionDiagramLabels();
});

const labelDirections = [[-1, 0], [1, 0], [0, -1], [0, 1], [-1, -1], [1, -1], [-1, 1], [1, 1]];
const labelGaps = [6, 16, 30, 48, 70, 102, 147, 210];

function positionDiagramLabels() {
  const plane = imagePlane.getBoundingClientRect();
  const map = diagram.getBoundingClientRect();
  const scale = plane.width / anatomyWidth;
  if (!scale) return;
  // In manual mode, keep the label positions tied to the artwork while it moves.
  const bounds = manualCamera
    ? { left: -diagramGutter, top: -diagramGutter, right: plane.width + diagramGutter, bottom: plane.height + diagramGutter }
    : { left: map.left - plane.left, top: map.top - plane.top, right: map.right - plane.left, bottom: map.bottom - plane.top };
  const makeAnchor = (x, y, bias = 0) => ({ x: x * scale, y: y * scale, bias });
  const names = [...destinationLabels];
  const markerPoints = destinationLabels.map(({ x, y }) => makeAnchor(x, y));
  for (const [id, hotspot] of hotspots) {
    const showName = diagramStage ? organRoles.has(id) : id === selected.id;
    const callout = showName && !hotspot.hidden && !hotspot.hasAttribute("data-destination-label");
    hotspot.toggleAttribute("data-callout", callout);
    if (callout) {
      const { point: [x, y] } = organsById.get(id);
      names.push({ x, y, side: hotspot.dataset.activeSide ?? hotspot.dataset.side, label: hotspot.querySelector(".hotspot-label") });
      markerPoints.push(makeAnchor(x, y));
    }
  }
  const routePoints = cargoLabels.map(({ route }) => Array.from({ length: 13 }, (_, index) => {
    const { x, y } = pointOnPath(route, index / 12);
    return makeAnchor(x, y);
  }));
  const markers = markerPoints.map(({ x, y }) => ({ left: x - 9, top: y - 9, right: x + 9, bottom: y + 9 }));
  const items = names.map(({ x, y, side, label }) => ({
    label, side, anchors: [makeAnchor(x, y)], avoid: routePoints.flat(),
  }));
  for (const [index, { route, entry, label }] of cargoLabels.entries()) {
    const preferred = route.cargoAt ?? 0.5;
    const anchors = [preferred, 0.33, 0.67, 0.2, 0.8].map((progress) => {
      const { x, y } = pointOnPath(route, progress);
      return makeAnchor(x, y, 42 * Math.abs(progress - preferred));
    });
    const avoid = routePoints.flatMap((points, other) => other === index ? [] : points);
    items.push({ label, entry, anchors, avoid });
  }

  // Measure all labels before writing positions so the layout doesn't need to reflow for each label.
  const sizes = items.map(({ label }) => [label.offsetWidth / 2, label.offsetHeight / 2]);
  const reserved = [...markers];
  const meets = (box, other) => box.left < other.right + 3 && box.right > other.left - 3
    && box.top < other.bottom + 3 && box.bottom > other.top - 3;
  const fit = (value, min, max) => min <= max ? Math.max(min, Math.min(max, value)) : (min + max) / 2;

  for (const [index, { label, entry, anchors, side, avoid }] of items.entries()) {
    const [halfWidth, halfHeight] = sizes[index];
    if (!halfWidth || !halfHeight) continue;
    let best;
    const consider = (anchor, dx, dy, sideBias = 0) => {
      const x = fit(anchor.x + dx, bounds.left + halfWidth + 7, bounds.right - halfWidth - 7);
      const y = fit(anchor.y + dy, bounds.top + halfHeight + 7, bounds.bottom - halfHeight - 7);
      const box = { left: x - halfWidth, right: x + halfWidth, top: y - halfHeight, bottom: y + halfHeight };
      const covered = labelMask(box, scale);
      const collision = reserved.some((other) => meets(box, other));
      const crossed = avoid.some((point) => point.x > box.left && point.x < box.right && point.y > box.top && point.y < box.bottom);
      const cost = Math.hypot(x - anchor.x, y - anchor.y) + anchor.bias + sideBias
        + (covered ? 5000 + covered : 0) + (collision ? 2000 : 0) + (crossed ? 30 : 0);
      if (!best || cost < best.cost) best = { anchor, x, y, box, cost };
    };
    for (const anchor of anchors) {
      if (entry) consider(anchor, 0, 0);
      for (const gap of labelGaps) {
        for (const [horizontal, vertical] of labelDirections) {
          const wrongSide = side && horizontal !== 0 && horizontal !== (side === "left" ? -1 : 1);
          consider(anchor, horizontal * (halfWidth + gap), vertical * (halfHeight + gap), wrongSide ? 12 : 0);
        }
      }
    }
    reserved.push(best.box);
    const dx = best.x - best.anchor.x;
    const dy = best.y - best.anchor.y;
    const length = Math.hypot(dx, dy);
    const distanceToEdge = Math.min(halfWidth / Math.abs(dx), halfHeight / Math.abs(dy), 1) * length;
    if (entry) {
      entry.style.left = best.anchor.x + "px";
      entry.style.top = best.anchor.y + "px";
    }
    label.style.setProperty("--label-dx", dx + "px");
    label.style.setProperty("--label-dy", dy + "px");
    label.style.setProperty("--label-leader", Math.max(0, length - distanceToEdge) + "px");
    label.style.setProperty("--label-angle", Math.atan2(dy, dx) + "rad");
  }
}

function renderOrganRoles(stage) {
  organRoles.clear();
  if (stage && stage.highlightOrgan !== false) organRoles.set(stage.organ, "focus");
  const relay = stage?.relay;
  if (relay) {
    organRoles.set(relay.source, "source");
    for (const [organ] of relay.responses) organRoles.set(organ, "response");
  }

  for (const [id, hotspot] of hotspots) {
    const role = organRoles.get(id);
    if (role) hotspot.dataset.role = role;
    else delete hotspot.dataset.role;
  }
  organRelay.hidden = !relay;
  organRelay.replaceChildren();
  if (!relay) return;

  const arrow = document.createElement("span");
  arrow.className = "relay-arrow";
  arrow.textContent = "→";
  arrow.setAttribute("aria-hidden", "true");
  organRelay.append(
    relayGroup(relay.sourceLabel || "ส่งสัญญาณ", "source", [[relay.source, relay.signal]]),
    arrow,
    relayGroup(relay.receiverLabel || "อวัยวะที่ตอบสนอง", "response", relay.responses),
  );
}

function relayGroup(label, role, entries) {
  const group = document.createElement("div");
  group.className = "relay-group";
  group.dataset.role = role;
  const heading = document.createElement("span");
  heading.className = "relay-heading";
  heading.textContent = label;
  group.append(heading);
  for (const [id, action] of entries) {
    const organ = organsById.get(id);
    const button = document.createElement("button");
    button.type = "button";
    button.setAttribute("aria-controls", "organ-details");
    const name = document.createElement("strong");
    name.textContent = organ.name;
    const effect = document.createElement("small");
    effect.textContent = action;
    button.append(name, effect);
    button.addEventListener("click", () => openOrganExplanation(organ, button));
    group.append(button);
  }
  return group;
}

function showStage(index) {
  if (index === currentStageIndex) return;
  currentStageIndex = index;
  const stage = stages[index];
  diagramStage = stage;
  stageTitle.textContent = stage.title;
  stageDescription.textContent = stage.description;
  renderOrganRoles(stage);
  renderRouteLabels(stage.routes);
  const chapters = lessons[activeLesson].chapters;
  const activeStep = chapters ? chapters.findLastIndex((chapter) => chapter.at <= stage.stepIndex) : index;
  for (const [step, button] of stepButtons.entries()) {
    if (step === activeStep) button.setAttribute("aria-current", "step");
    else button.removeAttribute("aria-current");
    button.dataset.passed = String(step < activeStep);
  }
  if (chapters) renderGuideProcess(stage, index);
  selectOrgan(organsById.get(stage.organ));
}

function renderGuideProcess(stage, index) {
  const position = "ขั้นที่ " + (stage.stepIndex + 1) + " จาก " + lessons[activeLesson].stages.length;
  const part = stage.parts ? "ช่วง " + (stage.partIndex + 1) + " จาก " + stage.parts.length : "";
  guidePosition.textContent = lessons[activeLesson].balance ? part : [position, part].filter(Boolean).join(" · ");
  guidePrevious.disabled = index === 0;
  guideNext.disabled = index === stages.length - 1;
  guideNext.textContent = guideNext.disabled ? "จบเส้นทาง ✓" : "ถัดไป →";
  if (stage.parts) {
    renderGuideParts(stage, index);
    return;
  }
  guideProcess.removeAttribute("role");
  guideProcess.removeAttribute("aria-label");
  guideProcess.dataset.layout = "chain";
  const items = stage.process.map(([icon, title, detail], order) => {
    const item = document.createElement("div");
    item.className = "guide-card";
    item.style.setProperty("--order", order);
    const visual = document.createElement("span");
    visual.className = "guide-symbol";
    visual.dataset.icon = icon;
    visual.setAttribute("aria-hidden", "true");
    const label = document.createElement("strong");
    label.textContent = title;
    item.append(visual, label);
    if (detail) {
      const text = document.createElement("span");
      text.textContent = detail;
      item.append(text);
    }
    return item;
  });
  guideProcess.replaceChildren(...items);
}

function renderGuideParts(stage, index) {
  const firstView = index - stage.partIndex;
  const keepFocus = guideProcess.contains(document.activeElement);
  guideProcess.dataset.layout = "parts";
  guideProcess.setAttribute("role", "group");
  guideProcess.setAttribute("aria-label", lessons[activeLesson].balance
    ? "ช่วงของเส้นทาง" : "ช่วงย่อยของขั้นที่ " + (stage.stepIndex + 1));
  const buttons = stage.parts.map((part, partIndex) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = part.short;
    if (partIndex === stage.partIndex) button.setAttribute("aria-current", "step");
    button.addEventListener("click", () => goToGuideStep(firstView + partIndex));
    return button;
  });
  guideProcess.replaceChildren(...buttons);
  if (keepFocus) buttons[stage.partIndex].focus({ preventScroll: true });
}

function goToGuideStep(index) {
  stopFrame();
  guideIndex = index;
  const stage = stages[index];
  elapsed = lessMotion.matches ? stage.end : stage.start;
  activateWalkthrough(stage.system || "digest");
  setPlayback(lessMotion.matches ? "paused" : "playing");
  render();
  if (state === "playing") nextFrame = requestAnimationFrame(tick);
}

guidePrevious.addEventListener("click", () => goToGuideStep(guideIndex - 1));
guideNext.addEventListener("click", () => goToGuideStep(guideIndex + 1));
guideReplay.addEventListener("click", () => goToGuideStep(guideIndex));
guideMap.addEventListener("click", () => {
  figure.focus({ preventScroll: true });
  figure.scrollIntoView({ block: "start", behavior: lessMotion.matches ? "instant" : "smooth" });
});

function pointOnPath({ points, distances }, progress) {
  const distance = distances.at(-1) * progress;
  let segment = 1;
  while (segment < points.length - 1 && distances[segment] < distance) segment += 1;
  const ratio = (distance - distances[segment - 1]) / (distances[segment] - distances[segment - 1]);
  const [fromX, fromY] = points[segment - 1];
  const [toX, toY] = points[segment];
  return { x: fromX + (toX - fromX) * ratio, y: fromY + (toY - fromY) * ratio, segment };
}

function tracePath(stage, progress) {
  const { points } = stage;
  const { x, y, segment } = pointOnPath(stage, progress);
  animation.beginPath();
  animation.moveTo(...points[0]);
  for (let index = 1; index < segment; index += 1) animation.lineTo(...points[index]);
  animation.lineTo(x, y);
  animation.strokeStyle = "#fff3bd";
  animation.lineWidth = 5;
  animation.stroke();
  animation.strokeStyle = "#9c6328";
  animation.lineWidth = 1.6;
  animation.stroke();
  return [x, y];
}

function bead(x, y, radius, color) {
  animation.beginPath();
  animation.arc(x, y, radius, 0, Math.PI * 2);
  animation.fillStyle = color;
  animation.fill();
  animation.lineWidth = 2.3;
  animation.strokeStyle = "#fff9e7";
  animation.stroke();
}

function drawBite(x, y, color) {
  animation.save();
  animation.translate(x, y);
  animation.rotate(-0.28);
  animation.beginPath();
  animation.roundRect(-10, -9, 20, 18, 5);
  animation.strokeStyle = "#965533";
  animation.lineWidth = 3.5;
  animation.stroke();
  animation.fillStyle = "#f9c170";
  animation.fill();
  bead(-2, -1, 3.6, color);
  animation.restore();
}

function drawFlow(route, progress, showRelay) {
  const { points, color, interval = [0, 1] } = route;
  const [from, to] = interval;
  animation.save();
  if (showRelay && progress < from) animation.globalAlpha = 0.26;
  if (showRelay && route.signal && progress > to && progress < 1) animation.globalAlpha = 0.62;
  animation.beginPath();
  animation.moveTo(...points[0]);
  for (const point of points.slice(1)) animation.lineTo(...point);
  animation.lineWidth = 5;
  animation.strokeStyle = "#fffdf0";
  animation.stroke();
  animation.setLineDash(route.signal || (!showRelay && !route.solid) ? [3, 5] : []);
  animation.lineWidth = 2.5;
  animation.strokeStyle = color;
  animation.stroke();
  animation.setLineDash([]);

  const [tipX, tipY] = points.at(-1);
  const [prevX, prevY] = points.at(-2);
  const angle = Math.atan2(tipY - prevY, tipX - prevX);
  animation.save();
  animation.translate(tipX, tipY);
  animation.rotate(angle);
  animation.beginPath();
  animation.moveTo(-7, -4);
  animation.lineTo(0, 0);
  animation.lineTo(-7, 4);
  animation.stroke();
  animation.restore();
  animation.restore();

  if (progress < from || progress > to) return;
  const travel = (progress - from) / (to - from);
  for (let index = 0; index < 3; index += 1) {
    const { x, y } = pointOnPath(route, (travel * 2 + index / 3) % 1);
    bead(x, y, 4, color);
  }
}

function render() {
  const index = lessons[activeLesson].chapters ? guideIndex
    : elapsed === totalTime ? stages.length - 1 : stages.findIndex((stage) => elapsed < stage.end);
  showStage(index);
  const stage = stages[index];
  const progress = lessMotion.matches && state === "playing" ? 0.62 : (elapsed - stage.start) / stage.duration;
  animation.clearRect(0, 0, anatomyWidth, anatomyHeight);
  if (stage.illustration) drawLessonAnatomy(animation, stage.illustration);
  drawOrganHighlights(animation, organRoles, progress);
  if (stage.points) {
    const [x, y] = tracePath(stage, progress);
    if (stage.organ === "mouth" && progress < 0.72) drawBite(x, y, stage.color);
    else bead(x, y, stage.organ === "colon" || stage.organ === "rectum" ? 7.2 : 6.6, stage.color);
  }
  for (const route of stage.routes) drawFlow(route, progress, Boolean(stage.relay));
}

function tick(time) {
  const guided = Boolean(lessons[activeLesson].chapters);
  const limit = guided ? stages[guideIndex].end : totalTime;
  if (lastFrameTime) elapsed = Math.min(limit, elapsed + time - lastFrameTime);
  lastFrameTime = time;
  render();
  if (elapsed < limit) {
    nextFrame = requestAnimationFrame(tick);
  } else {
    stopFrame();
    if (guided) {
      setPlayback("paused");
      return;
    }
    setPlayback("complete");
    stageTitle.textContent = lessons[activeLesson].endTitle;
    stageDescription.textContent = lessons[activeLesson].end;
  }
}

play.addEventListener("click", () => {
  if (state === "playing") {
    stopFrame();
    setPlayback("paused");
    return;
  }
  if (state === "complete") elapsed = 0;
  activateWalkthrough();
  setPlayback("playing");
  render();
  nextFrame = requestAnimationFrame(tick);
});

function returnToMap() {
  stopFrame();
  if (state === "playing") setPlayback("paused");
  delete figure.dataset.walkthrough;
  diagramStage = undefined;
  animation.clearRect(0, 0, anatomyWidth, anatomyHeight);
  detailsPanel.setAttribute("aria-live", "polite");
  renderOrganRoles();
  renderRouteLabels([]);
  selectOrgan(selected);
}

function resetStory() {
  setPlayback("ready");
  elapsed = 0;
  currentStageIndex = -1;
  stageTitle.textContent = lessons[activeLesson].introTitle;
  stageDescription.textContent = lessons[activeLesson].intro;
  for (const button of stepButtons) {
    button.removeAttribute("aria-current");
    delete button.dataset.passed;
  }
  returnToMap();
}

reset.addEventListener("click", () => {
  resetStory();
  play.focus();
});

window.addEventListener("hashchange", showLessonRoute);

document.addEventListener("anatomy-explore", (event) => {
  const { system, organ } = event.detail;
  const guided = Boolean(lessons[activeLesson].chapters);
  if (organ && guided && figure.dataset.walkthrough) {
    detailsPanel.setAttribute("aria-live", "polite");
    return;
  }
  if (!guided && system && system !== "all" && system !== activeLesson) {
    chooseLesson(system, false);
    location.hash = system;
  } else {
    returnToMap();
  }
});

document.addEventListener("visibilitychange", () => {
  if (document.hidden && state === "playing") {
    stopFrame();
    setPlayback("paused");
  }
});

showLessonRoute();
const diagramResize = new ResizeObserver(() => {
  frameDiagram();
  positionDiagramLabels();
});
diagramResize.observe(diagram);
diagramResize.observe(imagePlane);
