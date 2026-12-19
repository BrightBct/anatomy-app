const digestionSource = ["การย่อยและดูดซึม · NIDDK", "https://www.niddk.nih.gov/health-information/digestive-diseases/digestive-system-how-it-works"];
const intestineToBlood = [[213, 358], [160, 345], [120, 331], [93, 315]];
const habitMouth = { organ: "mouth", name: "ปาก", point: [200, 126], label: [104, 117] };
const habitBlood = { ...riskMarkers.blood, point: intestineToBlood.at(-1) };

const healthyHabits = {
  food: {
    color: "#23664b", tint: "#e5f2e9", title: "ร่างกายใช้สารอาหารอย่างไร",
    stages: [
      {
        label: "คาร์โบไฮเดรต",
        foods: "ข้าวกล้อง ข้าวโอ๊ต ข้าวโพด และมันเทศ",
        summary: "คาร์โบไฮเดรตที่ย่อยได้ให้กลูโคส ซึ่งเป็นแหล่งพลังงานสำคัญของสมองและกล้ามเนื้อ",
        markers: [
          { ...riskMarkers.blood, detail: "เลือดพากลูโคสจากอาหารไปยังเซลล์ทั่วร่างกาย" },
          { ...riskMarkers.brain, detail: "สมองใช้กลูโคสเป็นแหล่งพลังงานหลักในภาวะปกติ" },
        ],
        routes: [{ points: [[97, 252], [110, 209], [155, 152], [180, 109], [200, 64]], text: "กลูโคส" }],
        source: ["คาร์โบไฮเดรต · MedlinePlus", "https://medlineplus.gov/carbohydrates.html"],
      },
      {
        label: "โปรตีน",
        foods: "ปลา ไข่ เต้าหู้ และถั่วแดง",
        summary: "ร่างกายใช้กรดอะมิโนจากโปรตีนเพื่อสร้างและซ่อมแซมเนื้อเยื่อ รวมถึงกล้ามเนื้อ",
        markers: [
          { ...riskMarkers.blood, detail: "กรดอะมิโนที่ได้จากโปรตีนถูกลำเลียงในเลือดไปยังเซลล์" },
          { ...riskMarkers.legMuscle, detail: "เซลล์กล้ามเนื้อใช้กรดอะมิโนเป็นวัตถุดิบในการสร้างและซ่อมแซมโปรตีน" },
        ],
        routes: [{ points: bloodToLegMuscle, text: "กรดอะมิโน" }],
        source: ["โปรตีนในอาหาร · MedlinePlus", "https://medlineplus.gov/ency/article/002467.htm"],
      },
      {
        label: "ไขมันไม่อิ่มตัว",
        foods: "ปลาทู อะโวคาโด ถั่วลิสง และน้ำมันถั่วเหลือง",
        summary: "เวลาผัดผัก ลองใช้น้ำมันถั่วเหลืองแทนเนย การเลือกไขมันไม่อิ่มตัวแทนไขมันอิ่มตัวช่วยลดระดับคอเลสเตอรอล LDL ในเลือดได้ ไขมันในมื้ออาหารยังช่วยให้ลำไส้เล็กดูดซึมวิตามิน A, D, E และ K",
        markers: [{ ...riskMarkers.intestine, detail: "เมื่อมีไขมันในมื้ออาหาร ลำไส้เล็กดูดซึมวิตามิน A, D, E และ K ได้ง่ายขึ้น" }],
        source: ["ไขมันในอาหาร · MedlinePlus", "https://medlineplus.gov/ency/patientinstructions/000104.htm"],
      },
      {
        label: "ใยอาหาร",
        foods: "แอปเปิลทั้งเปลือก ส้ม บรอกโคลี และถั่วเขียว",
        summary: "ใยอาหารจากพืชช่วยให้อุจจาระนิ่มและขับถ่ายง่ายขึ้น โดยเฉพาะเมื่อดื่มน้ำเพียงพอ",
        markers: [{ organ: "colon", name: "ลำไส้ใหญ่", point: [261, 373], label: [326, 370], detail: "ใยอาหารบางชนิดช่วยเพิ่มปริมาตรอุจจาระ ทำให้ลำไส้ใหญ่เคลื่อนอุจจาระได้ง่ายขึ้น" }],
        source: ["ใยอาหารและการขับถ่าย · NIDDK", "https://www.niddk.nih.gov/health-information/digestive-diseases/constipation/eating-diet-nutrition"],
      },
      {
        label: "วิตามินและแร่ธาตุ",
        foods: "แครอตและฟักทองให้สารตั้งต้นของวิตามินเอ ส่วนแคลเซียมพบในนมและนมถั่วเหลืองเสริมแคลเซียม",
        summary: "วิตามินและแร่ธาตุทำหน้าที่ต่างกัน เช่น วิตามินเอช่วยเรื่องการมองเห็น และแคลเซียมช่วยให้กระดูกแข็งแรง",
        markers: [
          { ...riskMarkers.eyes, detailName: "ดวงตา", detail: "วิตามินเอช่วยให้จอประสาทตาทำงานตามปกติ รวมถึงการมองในที่แสงน้อย" },
          { ...riskMarkers.bone, detail: "แคลเซียมเป็นแร่ธาตุที่ใช้สร้างและรักษาความแข็งแรงของกระดูกและฟัน" },
        ],
        sources: [
          ["วิตามินเอ · NIH", "https://ods.od.nih.gov/factsheets/VitaminA-Consumer/"],
          ["แคลเซียม · NIH", "https://ods.od.nih.gov/factsheets/Calcium-Consumer/"],
        ],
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
const habitFoodExamples = document.querySelector("#habit-food-examples");
const habitSummary = document.querySelector("#habit-stage-summary");
const habitDetails = document.querySelector("#habit-organ-details");
const habitBodySources = document.querySelector("#habit-body-sources");
const habitLabels = document.querySelector("#habit-labels");
const habitDiagramContext = anatomyContext(document.querySelector("#habit-anatomy"));
issueResize.observe(habitLabels);

const plateProtein = document.querySelector("#plate-protein");
const plateResult = document.querySelector("#plate-result");
const plateChoices = [...document.querySelectorAll("[data-plate-choice]")];
const plateRouteTitle = document.querySelector("#plate-route-title");
const plateFoods = { fish: "ปลานิลย่าง", tofu: "เต้าหู้แข็ง" };
const proteinPer100g = { fish: 26.15, tofu: 17.27 };
const plateGrams = document.querySelector("#plate-grams");
const gramFormat = new Intl.NumberFormat("th-TH", { maximumFractionDigits: 1 });

function updatePlateAmounts() {
  const weight = plateGrams.valueAsNumber;
  const selected = plateProtein.dataset.food;
  const alternative = selected === "fish" ? "tofu" : "fish";
  const amounts = {};
  for (const choice of plateChoices) {
    const food = choice.dataset.plateChoice;
    amounts[food] = proteinPer100g[food] * weight / 100;
    choice.querySelector("[data-protein-grams]").textContent = "โปรตีน " + gramFormat.format(amounts[food]) + " กรัม";
  }
  document.querySelector("#plate-weight").textContent = weight + " กรัม";
  plateGrams.setAttribute("aria-valuetext", weight + " กรัมต่อชนิด");
  const difference = gramFormat.format(Math.abs(amounts[selected] - amounts[alternative]));
  const direction = amounts[selected] > amounts[alternative] ? "มากกว่า" : "น้อยกว่า";
  const equivalentWeight = Math.round(amounts[selected] * 100 / proteinPer100g[alternative]);
  document.querySelector("#plate-explanation").textContent =
    "ที่น้ำหนัก " + weight + " กรัม " + plateFoods[selected] + " ให้โปรตีน" + direction + plateFoods[alternative] +
    " ประมาณ " + difference + " กรัม ถ้าต้องการโปรตีนใกล้เคียงกัน ให้เทียบกับ" +
    plateFoods[alternative] + " ประมาณ " + equivalentWeight + " กรัม";
}
plateGrams.addEventListener("input", updatePlateAmounts);

function showPlateProtein(food) {
  const habit = healthyHabits.food;
  const protein = habit.stages.find(stage => stage.label === "โปรตีน");
  const name = plateFoods[food];
  for (const choice of plateChoices) choice.setAttribute("aria-pressed", String(choice.dataset.plateChoice === food));
  for (const button of habitSteps.children) {
    button.setAttribute("aria-pressed", String(button.textContent === protein.label));
  }
  renderHabitStage(habit, {
    label: "โปรตีนจาก" + name,
    foods: protein.foods,
    summary: "โปรตีนจาก" + name + "เริ่มย่อยในกระเพาะอาหาร เมื่อย่อยต่อในลำไส้เล็ก กรดอะมิโนจะถูกดูดซึมเข้าสู่เลือด ผ่านตับ แล้วส่งไปให้เซลล์ต่าง ๆ รวมถึงกล้ามเนื้อ",
    markers: [
      { ...riskMarkers.stomach, detail: "กรดและเอนไซม์ในกระเพาะช่วยให้โปรตีนจาก" + name + "แตกเป็นสายสั้น ๆ" },
      { ...riskMarkers.intestine, detail: "เอนไซม์ย่อยโปรตีนต่อจนได้กรดอะมิโน ซึ่งผ่านผนังลำไส้เล็กเข้าสู่เลือด" },
      { ...riskMarkers.liver, detail: "เลือดจากลำไส้พากรดอะมิโนมาที่ตับ ตับใช้บางส่วน ส่วนที่เหลือไหลเวียนไปยังเนื้อเยื่อต่าง ๆ" },
      protein.markers.find(marker => marker.organ === "leg-muscle"),
    ],
    routes: [
      { points: [riskMarkers.stomach.point, ...swallowedPath.slice(5)], text: "โปรตีนจาก" + name },
      { points: [riskMarkers.intestine.point, [186, 335], [173, 303], riskMarkers.liver.point], text: "กรดอะมิโนไปตับ" },
      { points: [riskMarkers.liver.point, [128, 282], [112, 320], [137, 385], riskMarkers.legMuscle.point], text: "กรดอะมิโนไปกล้ามเนื้อ" },
    ],
    sources: [digestionSource, protein.source],
  });
  plateProtein.dataset.food = food;
  updatePlateAmounts();
  document.querySelector("#plate-food-name").textContent = name;
  document.querySelector("#plate-instruction").textContent = "แตะ" + name + "บนจานเพื่อตามดูว่าโปรตีนไปไหน";
  plateRouteTitle.textContent = "เส้นทางโปรตีนจาก" + name;
  plateResult.hidden = false;
}

plateProtein.addEventListener("click", () => {
  showPlateProtein(plateProtein.dataset.food);
  plateRouteTitle.focus({ preventScroll: true });
  plateResult.closest("figure").scrollIntoView({ block: "nearest" });
});
for (const choice of plateChoices) {
  choice.addEventListener("click", () => showPlateProtein(choice.dataset.plateChoice));
}

function renderHabitStage(habit, stage) {
  habitFoodExamples.hidden = !stage.foods;
  habitFoodExamples.querySelector("span").textContent = stage.foods ?? "";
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
  plateProtein.dataset.food = "fish";
  document.querySelector("#plate-food-name").textContent = plateFoods.fish;
  document.querySelector("#plate-instruction").textContent = "แตะปลานิลย่างบนจานเพื่อตามดูว่าโปรตีนไปไหน";
  habitAction.textContent = habit.title;
  setIssueTone(habitLesson, habit);
  for (const button of habitButtons) button.setAttribute("aria-pressed", String(button.dataset.habit === id));
  for (const section of habitGuidance) section.hidden = section.dataset.habitGuidance !== id;

  const stepButtons = habit.stages.map(({ label }, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = label;
    button.setAttribute("aria-controls", "habit-anatomy habit-organ-details");
    button.setAttribute("aria-pressed", String(index === 0));
    button.addEventListener("click", () => {
      if (id === "food" && label === "โปรตีน") {
        showPlateProtein(plateProtein.dataset.food);
        return;
      }
      plateResult.hidden = true;
      for (const step of stepButtons) step.setAttribute("aria-pressed", String(step === button));
      renderHabitStage(habit, habit.stages[index]);
    });
    return button;
  });

  habitSteps.replaceChildren(...stepButtons);
  if (id === "food") showPlateProtein("fish");
  else {
    plateResult.hidden = true;
    renderHabitStage(habit, habit.stages[0]);
  }
}

for (const button of habitButtons) {
  setIssueTone(button, healthyHabits[button.dataset.habit]);
  button.addEventListener("click", () => {
    if (button.getAttribute("aria-pressed") !== "true") showHealthyHabit(button.dataset.habit);
  });
}

showHealthyHabit("food");
