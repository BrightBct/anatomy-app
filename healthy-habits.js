const digestionSource = ["การย่อยและดูดซึม · NIDDK", "https://www.niddk.nih.gov/health-information/digestive-diseases/digestive-system-how-it-works"];
const intestineToBlood = [[213, 358], [160, 345], [120, 331], [93, 315]];
const habitMouth = { organ: "mouth", name: "ปาก", point: [200, 126], label: [104, 117] };
const habitBlood = { ...riskMarkers.blood, point: intestineToBlood.at(-1) };

const healthyHabits = {
  food: {
    color: "#23664b", tint: "#e5f2e9", title: "สารอาหารช่วยร่างกายอย่างไร?",
    stages: [
      {
        label: "คาร์โบไฮเดรตที่ย่อยได้", effect: "ให้พลังงานแก่สมอง", unit: "กรัม", kcalPerGram: 4,
        sampleAmount: 50,
        summary: "คาร์โบไฮเดรตที่ย่อยได้ให้กลูโคส ซึ่งเป็นแหล่งพลังงานสำคัญของสมองและกล้ามเนื้อ",
        markers: [
          { ...riskMarkers.blood, detail: "เลือดพากลูโคสจากอาหารไปยังเซลล์ทั่วร่างกาย" },
          { ...riskMarkers.brain, detail: "สมองใช้กลูโคสเป็นแหล่งพลังงานหลักในภาวะปกติ" },
        ],
        routes: [{ points: [[97, 252], [110, 209], [155, 152], [180, 109], [200, 64]], text: "กลูโคส" }],
        source: ["คาร์โบไฮเดรต · MedlinePlus", "https://medlineplus.gov/carbohydrates.html"],
      },
      {
        label: "โปรตีน", effect: "สร้างและซ่อมแซมกล้ามเนื้อ", unit: "กรัม", kcalPerGram: 4,
        sampleAmount: 20,
        summary: "ร่างกายใช้กรดอะมิโนจากโปรตีนเพื่อสร้างและซ่อมแซมเนื้อเยื่อ รวมถึงกล้ามเนื้อ",
        markers: [
          { ...riskMarkers.blood, detail: "กรดอะมิโนที่ได้จากโปรตีนถูกลำเลียงในเลือดไปยังเซลล์" },
          { ...riskMarkers.legMuscle, detail: "เซลล์กล้ามเนื้อใช้กรดอะมิโนเป็นวัตถุดิบในการสร้างและซ่อมแซมโปรตีน" },
        ],
        routes: [{ points: bloodToLegMuscle, text: "กรดอะมิโน" }],
        source: ["โปรตีนในอาหาร · MedlinePlus", "https://medlineplus.gov/ency/article/002467.htm"],
      },
      {
        label: "ไขมัน", effect: "ช่วยลำไส้ดูดซึมวิตามิน", unit: "กรัม", kcalPerGram: 9,
        sampleAmount: 10,
        summary: "ร่างกายใช้ไขมันเป็นแหล่งพลังงาน ไขมันในมื้ออาหารยังช่วยให้ลำไส้เล็กดูดซึมวิตามิน A, D, E และ K",
        markers: [{ ...riskMarkers.intestine, detail: "เมื่อมีไขมันในมื้ออาหาร ลำไส้เล็กดูดซึมวิตามิน A, D, E และ K ได้ง่ายขึ้น" }],
        source: ["ไขมันในอาหาร · MedlinePlus", "https://medlineplus.gov/ency/patientinstructions/000104.htm"],
      },
      {
        label: "ใยอาหาร", effect: "ช่วยให้ขับถ่ายง่ายขึ้น", unit: "กรัม", dailyValue: 28,
        sampleAmount: 7,
        summary: "ใยอาหารจากพืชช่วยให้อุจจาระนิ่มและขับถ่ายง่ายขึ้น โดยเฉพาะเมื่อดื่มน้ำเพียงพอ",
        markers: [{ organ: "colon", name: "ลำไส้ใหญ่", point: [261, 373], label: [326, 370], detail: "ใยอาหารบางชนิดช่วยเพิ่มปริมาตรอุจจาระ ทำให้ลำไส้ใหญ่เคลื่อนอุจจาระได้ง่ายขึ้น" }],
        source: ["ใยอาหารและการขับถ่าย · NIDDK", "https://www.niddk.nih.gov/health-information/digestive-diseases/constipation/eating-diet-nutrition"],
      },
      {
        label: "วิตามินเอ", effect: "ช่วยให้มองเห็นในที่แสงน้อย", unit: "ไมโครกรัม RAE", dailyValue: 900,
        sampleAmount: 225,
        summary: "วิตามินเอช่วยให้จอประสาทตาทำงานและมองเห็นในที่แสงน้อย",
        markers: [{ ...riskMarkers.eyes, detailName: "ดวงตา", detail: "จอประสาทตาใช้สารที่สร้างจากวิตามินเอในการรับแสง" }],
        source: ["วิตามินเอ · NIH", "https://ods.od.nih.gov/factsheets/VitaminA-Consumer/"],
      },
      {
        label: "แคลเซียม", effect: "เป็นส่วนประกอบของกระดูกและฟัน", unit: "มก.", dailyValue: 1300,
        sampleAmount: 325,
        summary: "ร่างกายใช้แคลเซียมเป็นส่วนประกอบของกระดูกและฟัน",
        markers: [{ ...riskMarkers.bone, detail: "กระดูกสะสมแคลเซียมไว้ในโครงสร้าง ทำให้กระดูกแข็งแรง" }],
        source: ["แคลเซียม · NIH", "https://ods.od.nih.gov/factsheets/Calcium-Consumer/"],
      },
    ],
  },
  water: {
    color: "#176581", tint: "#e0f1f6", title: "เมื่อเราดื่มน้ำ",
    stages: [
      {
        label: "น้ำเข้าสู่เลือด",
        summary: "น้ำที่กลืนผ่านกระเพาะไปยังลำไส้ ลำไส้เล็กดูดซึมน้ำเข้าสู่กระแสเลือด",
        markers: [
          { ...habitMouth, detail: "เมื่อกลืน น้ำไหลผ่านหลอดอาหารลงสู่กระเพาะ" },
          { ...riskMarkers.intestine, detail: "น้ำเคลื่อนผ่านผนังลำไส้เข้าสู่เลือด" },
          { ...habitBlood, detail: "ระบบไหลเวียนเลือดช่วยกระจายน้ำไปยังส่วนต่าง ๆ ของร่างกาย" },
        ],
        routes: [{ points: swallowedPath, text: "น้ำที่ดื่ม" }, { points: intestineToBlood, text: "น้ำที่ดูดซึม" }],
        source: digestionSource,
      },
      {
        label: "ไตปรับสมดุลน้ำ",
        summary: "ไตช่วยรักษาสมดุลน้ำโดยปรับปริมาณน้ำที่ร่างกายเก็บไว้และที่ขับออกเป็นปัสสาวะ",
        markers: [
          { ...riskMarkers.kidneys, detail: "ไตกรองเลือด ดูดน้ำบางส่วนกลับ และขับน้ำส่วนเกินออกพร้อมของเสีย" },
          { ...riskMarkers.ureters, detail: "ท่อไตพาปัสสาวะจากไตไปเก็บที่กระเพาะปัสสาวะ" },
        ],
        routes: [{ points: kidneyToUreter, text: "ปัสสาวะ" }],
        source: ["การทำงานของไต · NIDDK", "https://www.niddk.nih.gov/health-information/kidney-disease/kidneys-how-they-work"],
      },
    ],
  },
  movement: {
    color: "#8b511a", tint: "#fff0dd", title: "เมื่อเราเดินเร็ว",
    stages: [
      {
        label: "กล้ามเนื้อเริ่มทำงาน",
        summary: "เมื่อก้าวเดิน กล้ามเนื้อขาหดและคลายตัวสลับกัน จึงใช้พลังงานมากกว่าตอนพัก",
        markers: [{ ...riskMarkers.legMuscle, detail: "กล้ามเนื้อขาช่วยพยุงร่างกายและออกแรงให้ก้าวไปข้างหน้า" }],
        source: ["กิจกรรมทางกาย · NHLBI", "https://www.nhlbi.nih.gov/health/heart/physical-activity"],
      },
      {
        label: "ส่งออกซิเจนไปที่ขา",
        summary: "เมื่อเดินเร็วขึ้น เรามักหายใจเร็วขึ้นและหัวใจเต้นถี่ขึ้น เพื่อส่งออกซิเจนไปให้กล้ามเนื้อที่กำลังทำงาน",
        markers: [
          { ...riskMarkers.lungs, detail: "ออกซิเจนจากอากาศที่หายใจเข้าสู่เลือดที่ปอด" },
          { ...riskMarkers.heart, detail: "หัวใจรับเลือดจากปอดและสูบฉีดเลือดที่มีออกซิเจนไปยังส่วนต่าง ๆ ของร่างกาย" },
          { ...riskMarkers.legMuscle, detail: "กล้ามเนื้อขาใช้ออกซิเจนเพื่อช่วยสร้างพลังงานขณะเดิน" },
        ],
        routes: [
          { points: [[164, 229], [188, 218], [207, 223], [227, 236]], text: "เลือดจากปอด" },
          { points: [[227, 245], [223, 282], [213, 315], [187, 385], [162, 429]], text: "เลือดที่มีออกซิเจน" },
        ],
        source: ["หัวใจ ปอด และการออกกำลังกาย · NHLBI", "https://www.nhlbi.nih.gov/health/heart/physical-activity/types"],
      },
    ],
  },
  sleep: {
    color: "#633f8e", tint: "#f0e9f9", title: "เมื่อเรานอนหลับ",
    stages: [
      {
        label: "ช่วงเริ่มหลับ",
        summary: "เมื่อเข้าสู่ช่วงหลับแบบ NREM หัวใจมักเต้นช้าลงและความดันเลือดลดลง",
        markers: [
          { ...riskMarkers.brain, detail: "สมองยังทำงานระหว่างหลับ รูปแบบการทำงานเปลี่ยนไปตามช่วงของการนอน" },
          { ...riskMarkers.heart, detail: "อัตราการเต้นของหัวใจลดลงในช่วง NREM เมื่อเทียบกับตอนตื่น" },
        ],
        source: ["การนอนกับการทำงานของร่างกาย · NHLBI", "https://www.nhlbi.nih.gov/health/sleep/why-sleep-important"],
      },
      {
        label: "ตื่นหลังพักผ่อน",
        summary: "การนอนเพียงพอช่วยเรื่องสมาธิ ความจำ และการเรียนรู้ในวันถัดมา",
        markers: [{ ...riskMarkers.brain, detail: "สมองอาศัยการนอนเพื่อสนับสนุนการเรียนรู้และจดจำ เมื่อพักพอจึงจดจ่อกับสิ่งที่ทำได้ดีขึ้น" }],
        source: ["ประโยชน์ของการนอน · CDC", "https://www.cdc.gov/sleep/about/"],
      },
    ],
  },
};

const habitLesson = document.querySelector("#habit-lesson");
const habitAction = document.querySelector("#habit-action");
const habitButtons = [...document.querySelectorAll("[data-habit]")];
const habitGuidance = [...document.querySelectorAll("[data-habit-guidance]")];
const habitSteps = document.querySelector("#habit-steps");
const habitSummary = document.querySelector("#habit-stage-summary");
const habitDetails = document.querySelector("#habit-organ-details");
const habitBodySources = document.querySelector("#habit-body-sources");
const habitLabels = document.querySelector("#habit-labels");
const habitDiagramContext = anatomyContext(document.querySelector("#habit-anatomy"));
issueResize.observe(habitLabels);

const mealForm = document.querySelector("#meal-form");
const mealResults = document.querySelector("#meal-results");
const mealMessage = document.querySelector("#meal-message");
const mealCalculator = document.querySelector("#meal-calculator");
const mealFormat = new Intl.NumberFormat("th-TH", { maximumFractionDigits: 2 });

const mealInputs = healthyHabits.food.stages.map(stage => {
  const label = document.createElement("label");
  label.textContent = stage.label + " (" + stage.unit + ")";
  const input = document.createElement("input");
  input.type = "number";
  input.min = "0";
  input.step = "0.01";
  input.inputMode = "decimal";
  input.defaultValue = String(stage.sampleAmount);
  label.append(input);
  document.querySelector("#meal-fields").append(label);
  return input;
});

mealForm.addEventListener("input", () => {
  if (!mealResults.hidden) mealMessage.textContent = "กดคำนวณอีกครั้งเพื่อดูผลจากปริมาณใหม่";
  mealResults.hidden = true;
});
mealForm.addEventListener("submit", event => {
  event.preventDefault();
  const calculatedMeal = healthyHabits.food.stages.map((stage, index) => {
    const amount = mealInputs[index].valueAsNumber;
    return { stage, index, amount, kcal: amount * (stage.kcalPerGram ?? 0) };
  }).filter(item => item.amount > 0);
  mealResults.hidden = calculatedMeal.length === 0;
  mealMessage.textContent = calculatedMeal.length ? "" : "ใส่ปริมาณมากกว่า 0 อย่างน้อยหนึ่งช่อง";
  const energy = calculatedMeal.reduce((sum, item) => sum + item.kcal, 0);
  document.querySelector("#meal-energy").textContent = energy > 0
    ? "พลังงานจากคาร์โบไฮเดรตที่ย่อยได้ โปรตีน และไขมันที่กรอก ≈ " + mealFormat.format(energy) + " kcal"
    : "สัดส่วนเทียบกับค่าอ้างอิงต่อวันบนฉลากสหรัฐฯ";
  const breakdown = document.querySelector("#meal-breakdown");
  breakdown.replaceChildren();
  for (const { stage, index, amount, kcal } of calculatedMeal) {
    const result = document.createElement("button");
    result.type = "button";
    const quantity = mealFormat.format(amount) + " " + stage.unit;
    const contribution = stage.kcalPerGram ? mealFormat.format(kcal) + " kcal"
      : mealFormat.format(amount * 100 / stage.dailyValue) + "% ของค่าอ้างอิงต่อวัน";
    result.textContent = stage.label + " " + quantity + " · " + contribution;
    result.setAttribute("aria-controls", "habit-anatomy habit-organ-details");
    result.addEventListener("click", () => {
      const topic = habitSteps.children[index];
      topic.click();
      topic.focus();
    });
    breakdown.append(result);
  }
  if (calculatedMeal.length) habitSteps.children[calculatedMeal[0].index].click();
  if (calculatedMeal.length) document.querySelector("#meal-result-title").focus();
  else mealInputs[0].focus();
});

function renderHabitStage(habit, stage) {
  habitSummary.textContent = stage.summary;
  const names = stage.markers.map(({ name }) => name).join(" และ");
  habitDiagramContext.canvas.setAttribute("aria-label", habit.title + " · " + stage.label + " · " + names);
  renderIssueSteps(habitDetails, stage.markers);
  renderIssueDiagram(habitDiagramContext, habitLabels, stage.markers, stage.routes ?? [], habit.color, habitDetails);

  habitBodySources.replaceChildren(...(stage.sources ?? [stage.source]).map(([label, url]) => {
    const link = document.createElement("a");
    link.textContent = label + " ↗";
    link.href = url;
    return link;
  }));
}

function showHealthyHabit(id) {
  const habit = healthyHabits[id];
  habitLesson.dataset.habitView = id;
  mealCalculator.hidden = id !== "food";
  habitAction.textContent = habit.title;
  setIssueTone(habitLesson, habit);
  for (const button of habitButtons) button.setAttribute("aria-pressed", String(button.dataset.habit === id));
  for (const section of habitGuidance) section.hidden = section.dataset.habitGuidance !== id;

  const stepButtons = habit.stages.map(({ label, effect }, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = label;
    if (effect) {
      const role = document.createElement("span");
      role.className = "nutrient-role";
      role.textContent = effect;
      button.append(role);
    }
    button.setAttribute("aria-controls", "habit-anatomy habit-organ-details");
    button.setAttribute("aria-pressed", String(index === 0));
    button.addEventListener("click", () => {
      for (const step of stepButtons) step.setAttribute("aria-pressed", String(step === button));
      renderHabitStage(habit, habit.stages[index]);
    });
    return button;
  });

  habitSteps.replaceChildren(...stepButtons);
  renderHabitStage(habit, habit.stages[0]);
}

for (const button of habitButtons) {
  setIssueTone(button, healthyHabits[button.dataset.habit]);
  button.addEventListener("click", () => {
    if (button.getAttribute("aria-pressed") !== "true") showHealthyHabit(button.dataset.habit);
  });
}

showHealthyHabit("food");
