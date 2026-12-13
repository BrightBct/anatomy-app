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
    risk: {
      condition: "เมื่อหายใจเอาฝุ่น PM2.5 เข้าไปซ้ำ ๆ เป็นเวลานาน",
      paths: [{
        title: "จากปอดไปถึงหัวใจ",
        steps: [
          ["ปอด", "ฝุ่นอาจทำให้ทางเดินหายใจอักเสบ และเมื่อได้รับต่อเนื่อง การทำงานของปอดอาจลดลง"],
          ["หลอดเลือด", "การอักเสบที่เกิดขึ้นหลังสูดฝุ่นอาจส่งผลต่อหลอดเลือด ทำให้หลอดเลือดทำงานผิดปกติ"],
          ["หัวใจ", "เมื่อหลอดเลือดที่เลี้ยงหัวใจตีบลง เลือดไปเลี้ยงหัวใจได้น้อยลง ความเสี่ยงโรคหัวใจจึงเพิ่มขึ้น"],
        ],
      }],
      sources: [
        ["EPA · ฝุ่นกับปอดและหัวใจ", "https://www.epa.gov/pmcourse/course-outline-and-key-points-particle-pollution"],
        ["EPA · ผลต่อหลอดเลือด", "https://www.epa.gov/air-research/clinical-outcomes-related-particulate-matter-exposure-and-cardiovascular-disease"],
      ],
    },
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
    risk: {
      condition: "เมื่อผิวหรือดวงตาได้รับรังสี UV มากซ้ำ ๆ เป็นเวลานาน",
      paths: [
        {
          title: "ผลต่อผิว",
          steps: [
            ["เซลล์ผิวหนัง", "รังสี UV ทำลายเซลล์ผิว เมื่อความเสียหายสะสม ผิวอาจแก่เร็วและเสี่ยงมะเร็งผิวหนังมากขึ้น"],
          ],
        },
        {
          title: "ผลต่อการมองเห็น",
          steps: [
            ["เลนส์ตา", "การได้รับ UV สะสมเพิ่มความเสี่ยงที่เลนส์ตาจะขุ่น หรือที่เรียกว่าต้อกระจก"],
            ["การมองเห็น", "เมื่อเลนส์ขุ่น แสงผ่านได้ไม่ดี ภาพจึงอาจดูมัวลง"],
          ],
        },
      ],
      sources: [["WHO · รังสี UV กับผิวหนังและดวงตา", "https://www.who.int/news-room/fact-sheets/detail/ultraviolet-radiation"]],
    },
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
      condition: "เมื่อกินอาหารแปรรูปสูงเป็นหลัก ร่างกายอาจได้รับพลังงานหรือโซเดียมมากขึ้น ขึ้นอยู่กับชนิดและปริมาณที่กิน",
      paths: [
        {
          title: "ถ้าได้พลังงานเกินเป็นประจำ",
          steps: [
            ["เนื้อเยื่อไขมัน", "ในงานทดลอง ผู้ที่กินอาหารแปรรูปสูงกินพลังงานมากขึ้นและน้ำหนักเพิ่มขึ้น เมื่อได้พลังงานเกินต่อเนื่อง ร่างกายสามารถสะสมส่วนเกินเป็นไขมัน"],
            ["ตับ", "เมื่อมีไขมันส่วนเกินมากขึ้น ความเสี่ยงที่ไขมันจะสะสมในตับก็เพิ่มขึ้น"],
          ],
        },
        {
          title: "ถ้าได้โซเดียมสูงเป็นประจำ",
          steps: [
            ["หลอดเลือด", "อาหารแปรรูปบางชนิดมีโซเดียมสูง หากได้รับโซเดียมมากเป็นประจำ ความดันเลือดอาจสูงขึ้น"],
            ["หัวใจ", "ความดันเลือดที่สูงต่อเนื่องเพิ่มความเสี่ยงโรคหลอดเลือดหัวใจ"],
          ],
        },
      ],
      sources: [
        ["Hall และคณะ · อาหารแปรรูปสูงกับน้ำหนัก", "https://pubmed.ncbi.nlm.nih.gov/31105044/"],
        ["NIDDK · ไขมันพอกตับ", "https://www.niddk.nih.gov/health-information/liver-disease/nafld-nash/symptoms-causes"],
        ["WHO · โซเดียมกับความดันเลือด", "https://www.who.int/tools/elena/interventions/sodium-cvd-adults"],
      ],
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
      condition: "เมื่อดื่มชานมหวานหรือเครื่องดื่มเติมน้ำตาลบ่อย ๆ",
      paths: [
        {
          title: "เมื่อน้ำตาลสัมผัสฟันบ่อย",
          steps: [
            ["เคลือบฟัน", "แบคทีเรียในคราบฟันใช้น้ำตาลแล้วสร้างกรด กรดทำลายผิวฟันและเพิ่มความเสี่ยงฟันผุ"],
            ["เส้นประสาทในฟัน", "ถ้าฟันผุลึกถึงเนื้อเยื่อด้านใน อาจปวดฟันและเคี้ยวลำบาก"],
          ],
        },
        {
          title: "ถ้าดื่มจนได้พลังงานเกินและไขมันสะสมมากขึ้น",
          steps: [
            ["เนื้อเยื่อไขมัน", "พลังงานจากเครื่องดื่มหวานอาจทำให้ได้พลังงานเกินและน้ำหนักเพิ่มขึ้น"],
            ["ตับและกล้ามเนื้อ", "ไขมันส่วนเกินเพิ่มความเสี่ยงภาวะดื้อต่ออินซูลิน ซึ่งทำให้ตับและกล้ามเนื้อตอบสนองต่ออินซูลินได้ลดลง"],
            ["ตับอ่อน", "เมื่อเซลล์ตอบสนองต่ออินซูลินลดลง ตับอ่อนอาจต้องสร้างอินซูลินเพิ่ม ถ้าชดเชยไม่ไหว น้ำตาลในเลือดอาจสูงต่อเนื่อง"],
          ],
        },
      ],
      sources: [
        ["WHO · น้ำตาลและฟันผุ", "https://www.who.int/news-room/fact-sheets/detail/sugars-and-dental-caries"],
        ["NIDCR · เมื่อฟันผุลึก", "https://www.nidcr.nih.gov/health-info/tooth-decay"],
        ["WHO · เครื่องดื่มหวานและน้ำหนัก", "https://www.who.int/tools/elena/interventions/ssbs-adult-weight"],
        ["NIDDK · ภาวะดื้อต่ออินซูลิน", "https://www.niddk.nih.gov/health-information/diabetes/overview/what-is-diabetes/prediabetes-insulin-resistance"],
      ],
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
    title: "ยาแก้ปวดกลุ่ม NSAIDs เข้าสู่เลือด",
    summary: "ไอบูโพรเฟนเป็นตัวอย่างของยาแก้ปวดกลุ่ม NSAIDs เมื่อยาถูกดูดซึม เลือดจะพายาไปยังส่วนต่าง ๆ ของร่างกาย",
    risk: {
      condition: "เมื่อใช้ยาแก้ปวดกลุ่ม NSAIDs เป็นเวลานาน ความเสี่ยงขึ้นอยู่กับชนิดยา ขนาดยา และสุขภาพของแต่ละคน",
      paths: [
        {
          title: "จากแผลในกระเพาะไปถึงการเสียเลือด",
          steps: [
            ["กระเพาะอาหาร", "ยากลุ่มนี้อาจทำให้เยื่อบุกระเพาะถูกทำลายได้ง่ายขึ้น และเกิดแผลที่มีเลือดออกได้"],
            ["เลือด", "ถ้าเสียเลือดทีละน้อยเป็นเวลานาน อาจเกิดภาวะโลหิตจางและรู้สึกเหนื่อยง่าย"],
          ],
        },
        {
          title: "จากไตไปถึงสมดุลน้ำในร่างกาย",
          steps: [
            ["ไต", "การใช้ยากลุ่มนี้นาน ๆ อาจทำให้ไตเสียหายและกรองเลือดได้ลดลง"],
            ["น้ำและของเสียในร่างกาย", "ถ้าไตทำงานลดลงมาก น้ำส่วนเกินและของเสียอาจคั่ง เช่น มีอาการบวมที่ขาหรือข้อเท้า"],
          ],
        },
      ],
      sources: [
        ["NIDDK · แผลในกระเพาะอาหาร", "https://www.niddk.nih.gov/health-information/digestive-diseases/peptic-ulcers-stomach-ulcers/symptoms-causes"],
        ["NIDDK · เลือดออกในทางเดินอาหาร", "https://www.niddk.nih.gov/health-information/digestive-diseases/gastrointestinal-bleeding/symptoms-causes"],
        ["NIDDK · การใช้ยากับสุขภาพไต", "https://www.niddk.nih.gov/health-information/kidney-disease/keeping-kidneys-safe"],
        ["NIDDK · ผลจากการกรองของไตที่ลดลง", "https://www.niddk.nih.gov/health-information/kidney-disease/kidney-failure/what-is-kidney-failure"],
      ],
    },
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
const issueRiskCondition = document.querySelector("#issue-risk-condition");
const issueRiskPaths = document.querySelector("#issue-risk-paths");
const issueRiskSources = document.querySelector("#issue-risk-sources");
const issueRiskPrompt = issueRiskCondition.textContent;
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

function createIssueRiskPath({ title, steps }) {
  const path = document.createElement("div");
  const heading = document.createElement("h4");
  heading.textContent = title;
  const flow = document.createElement("ol");
  flow.className = "issue-risk-flow";
  flow.setAttribute("role", "list");
  for (const [name, detail] of steps) {
    const step = document.createElement("li");
    const label = document.createElement("strong");
    label.textContent = name;
    const explanation = document.createElement("p");
    explanation.textContent = detail;
    step.append(label, explanation);
    flow.append(step);
  }
  path.append(heading, flow);
  return path;
}

function renderIssueRisk({ condition = issueRiskPrompt, paths = [], sources = [] } = {}) {
  issueRiskCondition.textContent = condition;
  issueRiskPaths.replaceChildren(...paths.map(createIssueRiskPath));
  issueRiskSources.replaceChildren(...sources.map(([name, url]) => {
    const item = document.createElement("li");
    const link = document.createElement("a");
    link.href = url;
    link.textContent = name;
    item.append(link);
    return item;
  }));
  issueRiskSources.hidden = sources.length === 0;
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
  renderIssueRisk(factor.risk);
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
