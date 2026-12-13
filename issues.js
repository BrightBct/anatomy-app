const swallowedPath = [[200, 127], [200, 169], [201, 236], [213, 264], [247, 277], [239, 300], [219, 315], [170, 336], [187, 354], [213, 358]];

const issueCases = {
  normal: {
    color: "#46586d", tint: "#e8eef4",
    title: "อวัยวะทำงานตามปกติ",
    summary: "ปอด ลำไส้ และไตทำงานพร้อมกัน แม้เราจะไม่ได้สังเกต",
    markers: [
      { organ: "lungs", point: [246, 219], label: [318, 211], detail: "แลกเปลี่ยนออกซิเจนและคาร์บอนไดออกไซด์" },
      { organ: "small-intestine", point: [180, 377], label: [76, 385], detail: "ดูดซึมสารอาหารและน้ำจากทางเดินอาหาร" },
      { organ: "kidneys", point: [267, 321], label: [344, 307], detail: "กรองเลือดและช่วยรักษาสมดุลน้ำกับเกลือแร่" },
    ],
    routes: [],
  },
  dust: {
    color: "#663c96", tint: "#f1e8fa",
    title: "ฝุ่นจากอากาศเข้าสู่ปอด",
    summary: "ฝุ่นขนาดเล็กอย่าง PM2.5 ลงไปได้ลึกในปอดและส่งผลต่อระบบหายใจ",
    markers: [
      { name: "จมูก", point: [199, 110], label: [294, 105], detail: "ฝุ่นปะปนมากับอากาศที่หายใจเข้า" },
      { organ: "lungs", point: [173, 226], label: [90, 233], detail: "ฝุ่นขนาดเล็กเดินทางไปถึงส่วนลึกของปอดได้" },
    ],
    routes: [{ points: [[56, 77], [100, 83], [153, 97], [199, 110], [194, 149], [189, 183], [173, 226]] }],
  },
  sun: {
    color: "#9b4609", tint: "#fff0df",
    title: "รังสี UV สัมผัสผิวหนัง",
    summary: "แสงแดดมีรังสี UV ซึ่งอาจทำให้ผิวไหม้ ลองเปิดครีมกันแดดเพื่อเทียบภาพ",
    protectedSummary: "สีเขียวแสดงผิวบริเวณที่ทาครีมกันแดด ลูกศรสีส้มที่จางลงแสดงว่ารังสี UV ถึงผิวน้อยลง",
    markers: [
      { name: "รังสี UV", point: [343, 131], label: [343, 96] },
      { organ: "skin", point: [319, 340], label: [309, 396], detail: "บริเวณแขนเป็นตัวอย่างจุดที่แสงแดดสัมผัสผิว" },
    ],
    routes: [
      { points: [[326, 148], [303, 293]] },
      { points: [[347, 154], [315, 327]] },
      { points: [[368, 159], [326, 362]] },
    ],
  },
  food: {
    color: "#146648", tint: "#e0f2e8",
    title: "อาหารแปรรูปสูงกับพลังงานที่ได้รับ",
    summary: "บะหมี่กึ่งสำเร็จรูปและขนมขบเคี้ยวบางชนิดเป็นตัวอย่างของอาหารแปรรูปสูง ร่างกายย่อยและดูดซึมสารอาหารตามทางเดินอาหารเหมือนอาหารทั่วไป",
    risk: {
      title: "เมื่อกินอาหารแปรรูปสูงเป็นหลัก",
      detail: "ในงานทดลอง ผู้เข้าร่วมกินพลังงานมากขึ้นและน้ำหนักเพิ่มขึ้นในช่วงที่กินอาหารแปรรูปสูง หากได้รับพลังงานเกินที่ร่างกายใช้เป็นประจำ น้ำหนักมีแนวโน้มเพิ่มขึ้น",
    },
    markers: [
      { organ: "mouth", point: [200, 127], label: [104, 117], detail: "ฟันบดอาหารและน้ำลายเริ่มย่อยแป้ง" },
      { organ: "stomach", point: [247, 277], label: [336, 249], detail: "กระเพาะคลุกอาหารกับกรดและเอนไซม์" },
      { organ: "small-intestine", point: [213, 358], label: [76, 381], detail: "สารอาหารส่วนใหญ่ถูกดูดซึมที่ลำไส้เล็ก" },
    ],
    routes: [{ points: swallowedPath }],
  },
  "milk-tea": {
    color: "#185ba7", tint: "#e2eeff",
    title: "น้ำตาลในชานมหวานไปไหน?",
    summary: "ชานมหวานเป็นตัวอย่างของเครื่องดื่มที่เติมน้ำตาล ปริมาณน้ำตาลขึ้นอยู่กับสูตรและขนาดแก้ว",
    risk: {
      title: "เมื่อดื่มเครื่องดื่มหวานบ่อย ๆ",
      detail: "น้ำตาลเพิ่มพลังงานที่ได้รับในแต่ละวัน และอาจเพิ่มโอกาสน้ำหนักขึ้น น้ำตาลที่สัมผัสฟันบ่อย ๆ ยังเพิ่มความเสี่ยงฟันผุ",
    },
    markers: [
      { organ: "mouth", point: [200, 127], label: [104, 117], detail: "น้ำตาลสัมผัสฟันขณะดื่ม ชานมที่กลืนลงไปผ่านกระเพาะก่อนถึงลำไส้เล็ก" },
      { organ: "small-intestine", point: [213, 358], label: [304, 395], detail: "ลำไส้เล็กย่อยน้ำตาลบางชนิดให้เป็นน้ำตาลโมเลกุลเล็ก แล้วดูดซึมเข้าสู่เลือด" },
      { name: "กระแสเลือด", point: [93, 315], label: [75, 273], detail: "ระดับกลูโคสในเลือดอาจสูงขึ้นชั่วคราว แล้วอินซูลินช่วยให้เซลล์รับกลูโคสไปใช้หรือเก็บไว้" },
    ],
    routes: [
      { points: swallowedPath },
      { points: [[213, 358], [160, 345], [120, 331], [93, 315]], dashed: true },
    ],
  },
  medicine: {
    color: "#9c305a", tint: "#fce8ef",
    title: "ยาที่กินถูกดูดซึมเข้าสู่เลือดได้",
    summary: "เลือดพายาที่ดูดซึมแล้วไปยังส่วนต่าง ๆ ของร่างกาย การออกฤทธิ์และผลข้างเคียงขึ้นกับชนิดยา",
    markers: [
      { organ: "mouth", point: [200, 127], label: [104, 117], detail: "เริ่มจากการกลืนยา" },
      { organ: "small-intestine", point: [213, 358], label: [304, 395], detail: "ยาที่กินหลายชนิดถูกดูดซึมที่ลำไส้เล็ก" },
      { name: "กระแสเลือด", point: [93, 315], label: [75, 273], detail: "เลือดลำเลียงยาที่ดูดซึมแล้วไปยังส่วนต่าง ๆ" },
    ],
    routes: [
      { points: swallowedPath },
      { points: [[213, 358], [160, 345], [120, 331], [93, 315]], dashed: true },
    ],
  },
};

const issueCanvas = document.querySelector("#issue-anatomy");
const issueContext = anatomyContext(issueCanvas);
const issueResult = document.querySelector("#issue-result");
const issueLabels = document.querySelector("#issue-labels");
const issueTitle = document.querySelector("#issue-factor-title");
const issueSummary = document.querySelector("#issue-factor-summary");
const issueSteps = document.querySelector("#issue-factor-steps");
const issueRisk = document.querySelector("#issue-risk");
const issueRiskTitle = document.querySelector("#issue-risk-title");
const issueRiskDetail = document.querySelector("#issue-risk-detail");
const issueProtection = document.querySelector("#issue-protection");
const issueSunscreen = document.querySelector("#issue-sunscreen");
const issueButtons = [...document.querySelectorAll("[data-issue-factor]")];
const sunscreenTone = { color: "#13775b", tint: "#d8f4e9" };

function setIssueTone(element, { color, tint }) {
  element.style.setProperty("--issue-accent", color);
  element.style.setProperty("--issue-tint", tint);
}

function drawIssueMarker(point, label, color) {
  issueContext.beginPath();
  issueContext.moveTo(...point);
  issueContext.lineTo(...label);
  issueContext.strokeStyle = color;
  issueContext.lineWidth = 1.8;
  issueContext.stroke();
  issueContext.beginPath();
  issueContext.arc(...point, 4.8, 0, Math.PI * 2);
  issueContext.fillStyle = color;
  issueContext.fill();
  issueContext.strokeStyle = "#ffffff";
  issueContext.stroke();
}

function renderIssueFactor(id) {
  const factor = issueCases[id];
  const showingSun = id === "sun";
  const protectedSkin = showingSun && issueSunscreen.checked;
  setIssueTone(issueResult, factor);
  for (const button of issueButtons) {
    button.setAttribute("aria-pressed", String(button.dataset.issueFactor === id));
  }
  issueTitle.textContent = factor.title;
  issueSummary.textContent = protectedSkin ? factor.protectedSummary : factor.summary;
  issueRisk.hidden = !factor.risk;
  issueRiskTitle.textContent = factor.risk?.title ?? "";
  issueRiskDetail.textContent = factor.risk?.detail ?? "";
  issueProtection.hidden = !showingSun;
  issueCanvas.setAttribute("aria-label", "แผนภาพอวัยวะ " + factor.title);
  issueLabels.replaceChildren();
  issueSteps.replaceChildren();

  issueContext.clearRect(0, 0, anatomyWidth, anatomyHeight);
  issueContext.save();
  issueContext.globalAlpha = 0.52;
  drawAnatomy(issueContext);
  issueContext.restore();
  const highlights = new Map(factor.markers.filter(({ organ }) => organ)
    .map(({ organ }) => [organ, "focus"]));
  drawOrganHighlights(issueContext, highlights, 1, protectedSkin ? sunscreenTone : factor);
  issueContext.save();
  if (protectedSkin) issueContext.globalAlpha = 0.34;
  for (const { points, dashed } of factor.routes) drawAnatomyArrow(issueContext, points, factor.color, dashed, 4.2);
  issueContext.restore();

  for (const { organ, name = organsById.get(organ)?.name, point, label, detail } of factor.markers) {
    const tone = protectedSkin && organ === "skin" ? sunscreenTone : factor;
    drawIssueMarker(point, label, tone.color);
    const marker = document.createElement("span");
    marker.textContent = name;
    setIssueTone(marker, tone);
    marker.style.left = (label[0] / anatomyWidth * 100) + "%";
    marker.style.top = (label[1] / anatomyHeight * 100) + "%";
    issueLabels.append(marker);
    if (!detail) continue;
    const item = document.createElement("div");
    const term = document.createElement("dt");
    const description = document.createElement("dd");
    term.textContent = name;
    description.textContent = detail;
    item.append(term, description);
    issueSteps.append(item);
  }
}

issueSunscreen.addEventListener("change", () => renderIssueFactor("sun"));
for (const button of issueButtons) {
  setIssueTone(button, issueCases[button.dataset.issueFactor]);
  button.addEventListener("click", () => renderIssueFactor(button.dataset.issueFactor));
}
renderIssueFactor("normal");
