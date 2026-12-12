const systems = {
  digest: "การย่อยและดูดซึม",
  energy: "การใช้พลังงาน",
  waste: "การกำจัดของเสีย",
};

const organs = [
  {
    id: "brain", name: "สมอง", groups: ["digest"], point: [200, 64], label: "right",
    location: "อยู่ภายในกะโหลกศีรษะ",
    intro: "สมองส่งสัญญาณให้ระบบย่อยอาหารเริ่มเตรียมตัวเมื่อเห็น ได้กลิ่น หรือคิดถึงอาหาร",
    points: ["สัญญาณประสาทช่วยกระตุ้นต่อมน้ำลายและเริ่มกระตุ้นการหลั่งกรดในกระเพาะ"],
  },
  {
    id: "salivary-glands", name: "ต่อมน้ำลาย", groups: ["digest"], point: [159, 109], label: "left",
    location: "พบได้บริเวณแก้ม ใต้ขากรรไกร และใต้ลิ้น",
    intro: "ต่อมน้ำลายส่งน้ำลายผ่านท่อเข้าสู่ปาก",
    points: ["น้ำลายทำให้อาหารชุ่มและมีเอนไซม์อะไมเลสที่ช่วยเริ่มย่อยแป้ง"],
  },
  {
    id: "mouth", name: "ปาก", groups: ["digest"], point: [200, 127], label: "right",
    location: "จุดเริ่มต้นของทางเดินอาหาร",
    intro: "การย่อยเริ่มตั้งแต่เรากัดและเคี้ยวอาหาร",
    points: [
      "ฟันบดอาหารให้เล็กลง น้ำลายช่วยให้อาหารชุ่มและกลืนได้ง่าย",
      "อะไมเลสในน้ำลายเริ่มตัดสายแป้งให้สั้นลงและเกิดน้ำตาลอย่างมอลโทส",
    ],
  },
  {
    id: "esophagus", name: "หลอดอาหาร", groups: ["digest"], point: [200, 178], label: "left",
    location: "ท่อที่เชื่อมคอกับกระเพาะอาหาร",
    intro: "หลอดอาหารลำเลียงอาหารที่กลืนลงไปสู่กระเพาะอาหาร",
    points: ["กล้ามเนื้อผนังหลอดอาหารบีบตัวเป็นระลอกเพื่อดันอาหารลงไป"],
  },
  {
    id: "lungs", name: "ปอด", groups: ["waste"], point: [243, 200], label: "right",
    location: "อยู่ทั้งสองด้านของช่องอก",
    intro: "ปอดแลกเปลี่ยนก๊าซระหว่างอากาศกับเลือด",
    points: [
      "ออกซิเจนจากอากาศเข้าสู่เลือดเพื่อส่งไปยังเซลล์",
      "คาร์บอนไดออกไซด์จากการเผาผลาญสารอาหารเคลื่อนจากเลือดเข้าสู่ถุงลม แล้วออกมากับลมหายใจ",
    ],
  },
  {
    id: "heart", name: "หัวใจ", groups: ["energy"], point: [224, 235], label: "right",
    location: "อยู่กลางช่องอก เยื้องไปทางซ้ายเล็กน้อย",
    intro: "หัวใจสูบฉีดเลือดเพื่อลำเลียงสารอาหารและออกซิเจนไปทั่วร่างกาย",
    points: [
      "เลือดที่ไหลเวียนนำสารอาหารที่ดูดซึมแล้วไปให้เซลล์ใช้",
      "เลือดนำคาร์บอนไดออกไซด์จากเนื้อเยื่อกลับไปยังปอด",
    ],
  },
  {
    id: "liver", name: "ตับ", groups: ["digest", "energy", "waste"], point: [161, 273], label: "left",
    location: "อยู่ในช่องท้องส่วนบนด้านขวาของร่างกาย",
    intro: "ตับสร้างน้ำดี จัดการสารอาหาร และเปลี่ยนไนโตรเจนจากการสลายกรดอะมิโนเป็นยูเรีย",
    points: [
      "น้ำดีช่วยกระจายไขมันเป็นหยดเล็ก ๆ ให้เอนไซม์ไลเปสย่อยได้ง่ายขึ้น",
      "ไกลโคเจนในตับช่วยรักษาระดับกลูโคสในเลือดระหว่างมื้ออาหาร",
      "เมื่ออดอาหารนานขึ้น ตับใช้กลีเซอรอลช่วยสร้างกลูโคส และสร้างคีโตนจากกรดไขมันได้มากขึ้น",
      "ยูเรียที่ตับสร้างจะถูกลำเลียงทางเลือดไปให้ไตขับออก",
    ],
  },
  {
    id: "stomach", name: "กระเพาะอาหาร", groups: ["digest"], point: [257, 278], label: "right",
    location: "อยู่ในช่องท้องส่วนบนด้านซ้ายของร่างกาย",
    intro: "กระเพาะอาหารคลุกอาหารกับกรดและน้ำย่อย ก่อนทยอยส่งต่อไปยังลำไส้เล็ก",
    points: ["กรดและเอนไซม์ในกระเพาะช่วยเริ่มย่อยโปรตีน"],
  },
  {
    id: "gallbladder", name: "ถุงน้ำดี", groups: ["digest"], point: [174, 294], label: "left",
    location: "อยู่ใต้ตับ",
    intro: "ถุงน้ำดีเก็บน้ำดีที่ตับสร้างไว้",
    points: ["ฮอร์โมน CCK กระตุ้นให้ถุงน้ำดีบีบตัว น้ำดีไหลตามท่อไปยังลำไส้เล็กส่วนต้นและช่วยให้ไขมันแตกเป็นหยดเล็ก ๆ"],
  },
  {
    id: "pancreas", name: "ตับอ่อน", groups: ["digest", "energy"], point: [215, 305], label: "right",
    location: "อยู่ด้านหลังกระเพาะอาหาร",
    intro: "ตับอ่อนผลิตทั้งน้ำย่อยและฮอร์โมนที่ช่วยควบคุมระดับกลูโคส",
    points: [
      "ส่งเอนไซม์ย่อยอาหารและไบคาร์บอเนตผ่านท่อเข้าลำไส้เล็กส่วนต้น",
      "เซลล์เบตาหลั่งอินซูลินเข้าสู่เลือดหลังอาหาร ระดับกลูโคสที่เพิ่มขึ้นและฮอร์โมนจากลำไส้มีส่วนกระตุ้นการหลั่ง",
    ],
  },
  {
    id: "kidneys", name: "ไต", groups: ["waste"], point: [263, 320], label: "right",
    location: "อยู่ด้านหลังช่องท้องข้างกระดูกสันหลังทั้งสองข้าง",
    intro: "ไตกรองเลือดและช่วยรักษาสมดุลน้ำกับแร่ธาตุ",
    points: [
      "ไตดูดน้ำและสารที่ร่างกายยังต้องใช้กลับเข้าสู่เลือด",
      "ไตขับยูเรีย น้ำ และแร่ธาตุส่วนเกินออกทางปัสสาวะ",
    ],
  },
  {
    id: "colon", name: "ลำไส้ใหญ่", groups: ["digest", "waste"], point: [137, 369], label: "left",
    location: "ล้อมอยู่รอบลำไส้เล็ก",
    intro: "ลำไส้ใหญ่รับกากอาหารจากลำไส้เล็กและดูดน้ำกลับเข้าสู่ร่างกาย",
    points: ["กากอาหารที่เหลือรวมตัวเป็นอุจจาระ ก่อนถูกขับออกทางทวารหนัก"],
  },
  {
    id: "small-intestine", name: "ลำไส้เล็ก", groups: ["digest", "energy"], point: [215, 357], label: "right",
    location: "อยู่ระหว่างกระเพาะอาหารกับลำไส้ใหญ่",
    intro: "ลำไส้เล็กย่อยอาหารต่อและดูดซึมสารอาหารส่วนใหญ่",
    points: [
      "น้ำดีช่วยกระจายไขมัน เอนไซม์จากตับอ่อนและผนังลำไส้ช่วยย่อยอาหาร",
      "กลูโคสและกรดอะมิโนเข้าสู่หลอดเลือดฝอยในผนังลำไส้ จากนั้นเลือดไหลไปตับผ่านหลอดเลือดดำพอร์ทัล",
      "กรดไขมันสายยาวส่วนใหญ่เดินทางในอนุภาคไขมันผ่านระบบน้ำเหลืองก่อนเข้าสู่เลือด วิตามิน A, D, E และ K ดูดซึมร่วมกับไขมัน",
    ],
  },
  {
    id: "duodenum", name: "ลำไส้เล็กส่วนต้น", groups: ["digest"], point: [178, 330], label: "left",
    location: "เป็นส่วนแรกของลำไส้เล็ก ต่อจากกระเพาะอาหาร",
    intro: "ลำไส้เล็กส่วนต้นรับอาหารกึ่งเหลวจากกระเพาะและส่งสัญญาณให้ตับอ่อนกับถุงน้ำดีตอบสนอง",
    points: [
      "ซีครีตินกระตุ้นให้ตับอ่อนปล่อยไบคาร์บอเนตมาช่วยลดความเป็นกรด",
      "CCK กระตุ้นให้ตับอ่อนส่งเอนไซม์ และให้ถุงน้ำดีปล่อยน้ำดี",
    ],
  },
  {
    id: "skin", name: "ผิวหนัง", groups: ["waste"], point: [310, 339], label: "right", activeLabel: "left",
    location: "ปกคลุมอยู่ทั่วร่างกาย",
    intro: "ผิวหนังช่วยควบคุมอุณหภูมิของร่างกาย",
    points: [
      "เมื่อเหงื่อระเหยจากผิวหนัง ร่างกายจะระบายความร้อน",
      "น้ำและเกลือแร่บางส่วนออกมากับเหงื่อด้วย",
    ],
  },
  {
    id: "rectum", name: "ไส้ตรงและทวารหนัก", groups: ["digest", "waste"], point: [200, 441], label: "right",
    location: "อยู่ปลายทางเดินอาหาร",
    intro: "ไส้ตรงเก็บอุจจาระไว้ชั่วคราว ก่อนขับออกทางทวารหนัก",
    points: ["เมื่อถึงเวลาขับถ่าย กล้ามเนื้อหูรูดคลายตัวเพื่อให้อุจจาระออกจากร่างกาย"],
  },
  {
    id: "muscle", name: "กล้ามเนื้อ", groups: ["energy"], point: [92, 294], label: "left",
    location: "กระจายอยู่ทั่วร่างกาย ภาพแสดงตัวอย่างที่แขน",
    intro: "กล้ามเนื้อใช้พลังงานทั้งตอนพักและตอนเคลื่อนไหว",
    points: [
      "เก็บกลูโคสไว้เป็นไกลโคเจนสำหรับใช้ภายในกล้ามเนื้อ",
      "รับกลูโคสและกรดไขมันจากเลือดมาใช้ได้ด้วย",
    ],
  },
  {
    id: "adipose", name: "เนื้อเยื่อไขมัน", groups: ["energy"], point: [250, 429], label: "right",
    location: "พบได้ทั้งใต้ผิวหนังและรอบอวัยวะ",
    intro: "เนื้อเยื่อไขมันเป็นแหล่งเก็บพลังงานระยะยาว",
    points: ["เมื่อร่างกายระดมไขมันสะสม กรดไขมันจะถูกส่งทางเลือดให้หลายอวัยวะใช้เป็นพลังงาน"],
  },
];

const organsById = new Map(organs.map((organ) => [organ.id, organ]));
const filters = [...document.querySelectorAll("[data-system]")];
const hotspotContainer = document.querySelector("#hotspots");
const organList = document.querySelector("#organ-list");
const organCount = document.querySelector("#organ-count");
const details = {
  system: document.querySelector("#organ-system"),
  name: document.querySelector("#organ-name"),
  location: document.querySelector("#organ-location"),
  intro: document.querySelector("#organ-intro"),
  points: document.querySelector("#organ-points"),
  pointsTitle: document.querySelector("#organ-points-title"),
  step: document.querySelector("#organ-step"),
  stepPoints: document.querySelector("#organ-step-points"),
};
const hotspots = new Map();
const listButtons = new Map();
let selected = organsById.get("small-intestine");
let activeSystem = "all";

function detailItems(container, points) {
  container.replaceChildren(...points.map((point) => {
    const item = document.createElement("li");
    item.textContent = point;
    return item;
  }));
}

function renderDetails({ group, category = systems[group], title, location = "", intro, points = [], context = [] }) {
  details.system.dataset.group = group;
  details.system.textContent = category;
  details.name.textContent = title;
  details.location.textContent = location;
  details.location.hidden = !location;
  details.intro.textContent = intro;
  details.pointsTitle.hidden = points.length === 0;
  details.points.hidden = points.length === 0;
  details.step.hidden = context.length === 0;
  detailItems(details.points, points);
  detailItems(details.stepPoints, context);
}

function selectOrgan(organ, context) {
  selected = organ;
  const group = activeSystem === "all" ? organ.groups[0] : activeSystem;
  renderDetails({
    group, title: organ.name, location: organ.location, intro: organ.intro,
    points: organ.points, context,
  });
  for (const item of organs) {
    const pressed = String(item === organ);
    hotspots.get(item.id).setAttribute("aria-pressed", pressed);
    listButtons.get(item.id).setAttribute("aria-pressed", pressed);
  }
  document.dispatchEvent(new Event("anatomy-selected"));
}

for (const organ of organs) {
  const hotspot = document.createElement("button");
  hotspot.className = "hotspot";
  hotspot.type = "button";
  hotspot.dataset.side = organ.label;
  if (organ.activeLabel) hotspot.dataset.activeSide = organ.activeLabel;
  hotspot.dataset.group = organ.groups[0];
  hotspot.setAttribute("aria-label", organ.name);
  hotspot.setAttribute("aria-controls", "organ-details");
  hotspot.style.setProperty("--x", 100 * organ.point[0] / anatomyWidth + "%");
  hotspot.style.setProperty("--y", 100 * organ.point[1] / anatomyHeight + "%");
  const label = document.createElement("span");
  label.className = "hotspot-label";
  label.textContent = organ.name;
  label.setAttribute("aria-hidden", "true");
  hotspot.append(label);
  hotspots.set(organ.id, hotspot);
  hotspotContainer.append(hotspot);

  const item = document.createElement("button");
  item.type = "button";
  item.textContent = organ.name;
  item.setAttribute("aria-controls", "organ-details");
  item.addEventListener("click", () => exploreOrgan(organ));
  listButtons.set(organ.id, item);
  organList.append(item);
}

const defaultOrgans = { all: "small-intestine", digest: "small-intestine", energy: "liver", waste: "kidneys" };

function setSystem(system) {
  activeSystem = system;
  const visible = organs.filter((organ) => system === "all" || organ.groups.includes(system));
  for (const filter of filters) {
    filter.setAttribute("aria-pressed", String(filter.dataset.system === system));
  }
  for (const organ of organs) {
    const hidden = !visible.includes(organ);
    const hotspot = hotspots.get(organ.id);
    hotspot.hidden = hidden;
    hotspot.dataset.group = system === "all" ? organ.groups[0] : system;
    listButtons.get(organ.id).hidden = hidden;
  }
  organCount.textContent = visible.length + " ตำแหน่ง";
  selectOrgan(visible.includes(selected) ? selected : organsById.get(defaultOrgans[system]));
}

function explore(change, system) {
  document.dispatchEvent(new CustomEvent("anatomy-explore", { detail: { system } }));
  change();
}

function exploreOrgan(organ) {
  document.dispatchEvent(new CustomEvent("anatomy-explore", { detail: { organ: organ.id } }));
  selectOrgan(organ);
}

for (const filter of filters) {
  filter.addEventListener("click", () => explore(() => setSystem(filter.dataset.system), filter.dataset.system));
}

setSystem(activeSystem);
