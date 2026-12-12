const swallowedPath = [[200, 127], [200, 169], [201, 236], [213, 264], [247, 277], [239, 300], [219, 315], [170, 336], [187, 354], [213, 358]];

const issueCases = {
  normal: {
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
    title: "ฝุ่นจากอากาศเข้าสู่ปอด",
    summary: "ฝุ่นขนาดเล็กอย่าง PM2.5 ลงไปได้ลึกในปอดและส่งผลต่อระบบหายใจ",
    markers: [
      { name: "จมูก", point: [199, 110], label: [294, 105], detail: "ฝุ่นปะปนมากับอากาศที่หายใจเข้า" },
      { organ: "lungs", point: [173, 226], label: [90, 233], detail: "ฝุ่นขนาดเล็กเดินทางไปถึงส่วนลึกของปอดได้" },
    ],
    routes: [{ color: "#735091", points: [[56, 77], [100, 83], [153, 97], [199, 110], [194, 149], [189, 183], [173, 226]] }],
  },
  sun: {
    title: "รังสี UV สัมผัสผิวหนัง",
    summary: "แสงแดดมีรังสี UV ซึ่งอาจทำให้ผิวไหม้ ลองเปิดครีมกันแดดเพื่อเทียบภาพ",
    protectedSummary: "ครีมกันแดดที่ใช้ตามฉลากช่วยลดรังสี UV ที่ถึงผิว ภาพใช้ลูกศรจางลงเพื่อแสดงผลนี้",
    markers: [
      { name: "รังสี UV", point: [343, 131], label: [343, 96] },
      { organ: "skin", point: [319, 340], label: [309, 396], detail: "บริเวณแขนเป็นตัวอย่างจุดที่แสงแดดสัมผัสผิว" },
    ],
    routes: [
      { color: "#a46316", points: [[326, 148], [303, 293]] },
      { color: "#a46316", points: [[347, 154], [315, 327]] },
      { color: "#a46316", points: [[368, 159], [326, 362]] },
    ],
  },
  food: {
    title: "อาหารผ่านทางเดินอาหาร",
    summary: "ร่างกายย่อยอาหารและดูดซึมสารอาหารไปให้เซลล์ใช้",
    markers: [
      { organ: "mouth", point: [200, 127], label: [104, 117], detail: "ฟันบดอาหารและน้ำลายเริ่มย่อยแป้ง" },
      { organ: "stomach", point: [247, 277], label: [336, 249], detail: "กระเพาะคลุกอาหารกับกรดและเอนไซม์" },
      { organ: "small-intestine", point: [213, 358], label: [76, 381], detail: "สารอาหารส่วนใหญ่ถูกดูดซึมที่ลำไส้เล็ก" },
    ],
    routes: [{ color: "#a46316", points: swallowedPath }],
  },
  water: {
    title: "น้ำจากทางเดินอาหารสู่เลือด",
    summary: "น้ำที่ดื่มถูกดูดซึมเข้าสู่เลือด ไตช่วยปรับปริมาณน้ำที่เก็บไว้และขับออก",
    markers: [
      { organ: "mouth", point: [200, 127], label: [104, 117], detail: "น้ำที่ดื่มไหลผ่านทางเดินอาหาร" },
      { organ: "small-intestine", point: [213, 358], label: [78, 384], detail: "น้ำถูกดูดซึมเข้าสู่กระแสเลือด" },
      { organ: "kidneys", point: [265, 319], label: [340, 310], detail: "ไตกรองเลือดและปรับปริมาณน้ำที่ขับออกทางปัสสาวะ" },
    ],
    routes: [
      { color: "#29669a", points: swallowedPath },
      { color: "#29669a", points: [[213, 358], [238, 348], [252, 332], [265, 319]], dashed: true },
    ],
  },
  medicine: {
    title: "ยาที่กินถูกดูดซึมเข้าสู่เลือดได้",
    summary: "เลือดพายาที่ดูดซึมแล้วไปยังส่วนต่าง ๆ ของร่างกาย การออกฤทธิ์และผลข้างเคียงขึ้นกับชนิดยา",
    markers: [
      { organ: "mouth", point: [200, 127], label: [104, 117], detail: "เริ่มจากการกลืนยา" },
      { organ: "small-intestine", point: [213, 358], label: [304, 395], detail: "ยาที่กินหลายชนิดถูกดูดซึมที่ลำไส้เล็ก" },
      { name: "กระแสเลือด", point: [93, 315], label: [75, 273], detail: "เลือดลำเลียงยาที่ดูดซึมแล้วไปยังส่วนต่าง ๆ" },
    ],
    routes: [
      { color: "#735091", points: swallowedPath },
      { color: "#735091", points: [[213, 358], [160, 345], [120, 331], [93, 315]], dashed: true },
    ],
  },
};

const issueCanvas = document.querySelector("#issue-anatomy");
const issueContext = anatomyContext(issueCanvas);
const issueLabels = document.querySelector("#issue-labels");
const issueTitle = document.querySelector("#issue-factor-title");
const issueSummary = document.querySelector("#issue-factor-summary");
const issueSteps = document.querySelector("#issue-factor-steps");
const issueProtection = document.querySelector("#issue-protection");
const issueSunscreen = document.querySelector("#issue-sunscreen");
const issueButtons = [...document.querySelectorAll("[data-issue-factor]")];

function drawIssueMarker(point, label) {
  issueContext.beginPath();
  issueContext.moveTo(...point);
  issueContext.lineTo(...label);
  issueContext.strokeStyle = "#4e7670";
  issueContext.lineWidth = 1.4;
  issueContext.stroke();
  issueContext.beginPath();
  issueContext.arc(...point, 4, 0, Math.PI * 2);
  issueContext.fillStyle = "#28554f";
  issueContext.fill();
  issueContext.strokeStyle = "#ffffff";
  issueContext.stroke();
}

function renderIssueFactor(id) {
  const factor = issueCases[id];
  const showingSun = id === "sun";
  const protectedSkin = showingSun && issueSunscreen.checked;
  for (const button of issueButtons) {
    button.setAttribute("aria-pressed", String(button.dataset.issueFactor === id));
  }
  issueTitle.textContent = factor.title;
  issueSummary.textContent = protectedSkin ? factor.protectedSummary : factor.summary;
  issueProtection.hidden = !showingSun;
  issueCanvas.setAttribute("aria-label", "แผนภาพอวัยวะ " + factor.title);
  issueLabels.replaceChildren();
  issueSteps.replaceChildren();

  issueContext.clearRect(0, 0, anatomyWidth, anatomyHeight);
  drawAnatomy(issueContext);
  const highlights = new Map(factor.markers.filter(({ organ }) => organ)
    .map(({ organ }) => [organ, protectedSkin || id === "normal" ? "response" : "focus"]));
  drawOrganHighlights(issueContext, highlights, 1);
  issueContext.save();
  if (protectedSkin) issueContext.globalAlpha = 0.34;
  for (const { points, color, dashed } of factor.routes) drawAnatomyArrow(issueContext, points, color, dashed);
  issueContext.restore();

  for (const { organ, name = organsById.get(organ)?.name, point, label, detail } of factor.markers) {
    drawIssueMarker(point, label);
    const marker = document.createElement("span");
    marker.textContent = name;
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
  button.addEventListener("click", () => renderIssueFactor(button.dataset.issueFactor));
}
renderIssueFactor("normal");
