const digestionSource = ["การย่อยและดูดซึม · NIDDK", "https://www.niddk.nih.gov/health-information/digestive-diseases/digestive-system-how-it-works"];
const intestineToBlood = [[213, 358], [160, 345], [120, 331], [93, 315]];
const habitMouth = { organ: "mouth", name: "ปาก", point: [200, 126], label: [104, 117] };
const habitBlood = { ...riskMarkers.blood, point: intestineToBlood.at(-1) };

const healthyHabits = {
  food: {
    color: "#23664b", tint: "#e5f2e9", title: "ถ้ากินแบบนี้ทุกวัน ร่างกายจะได้รับผลอย่างไร?",
    stages: [
      {
        label: "คาร์โบไฮเดรตที่ย่อยได้", effect: "ให้พลังงานแก่สมอง", unit: "กรัม", kcalPerGram: 4,
        key: "carbs", sampleAmount: 240,
        shortTerm: "หลังย่อย คาร์โบไฮเดรตให้กลูโคสที่สมองและกล้ามเนื้อใช้เป็นพลังงาน ปริมาณรวมต่อวันบอกระดับน้ำตาลหลังมื้อหนึ่งไม่ได้",
        usualLongTerm: "คาร์โบไฮเดรตเป็นแหล่งพลังงานประจำวันของสมองและกล้ามเนื้อ ผลต่อสุขภาพยังขึ้นกับชนิดอาหารและพลังงานรวม",
        low: "ถ้าได้รับคาร์โบไฮเดรตน้อยมากเป็นประจำ ร่างกายจะพึ่งไขมันเป็นแหล่งพลังงานมากขึ้น",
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
        key: "protein", sampleAmount: 65,
        shortTerm: "เมื่อมื้ออาหารมีโปรตีน ร่างกายจะย่อยเป็นกรดอะมิโนที่กล้ามเนื้อนำไปใช้สร้างและซ่อมแซมเนื้อเยื่อ",
        usualLongTerm: "การได้รับโปรตีนและพลังงานเพียงพอเป็นประจำช่วยให้ร่างกายมีวัตถุดิบสำหรับรักษามวลกล้ามเนื้อ",
        low: "ถ้าโปรตีนไม่พอต่อความต้องการจริงเป็นเวลานาน กล้ามเนื้ออาจซ่อมแซมได้ไม่เต็มที่ โดยเฉพาะเมื่อได้รับพลังงานไม่พอด้วย",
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
        key: "fat", sampleAmount: 65,
        shortTerm: "ไขมันในมื้ออาหารช่วยให้ลำไส้เล็กดูดซึมวิตามิน A, D, E และ K ได้ ปริมาณที่ดูดซึมขึ้นกับอาหารในมื้อนั้น",
        usualLongTerm: "ไขมันช่วยให้ได้รับกรดไขมันจำเป็นอย่างต่อเนื่อง ผลต่อหัวใจยังขึ้นกับชนิดของไขมันที่เลือกกิน",
        low: "ถ้ากินไขมันน้อยมากต่อเนื่อง อาจได้รับกรดไขมันจำเป็นไม่พอ และดูดซึมวิตามินที่ละลายในไขมันได้ยากขึ้น",
        summary: "ร่างกายใช้ไขมันเป็นแหล่งพลังงาน ไขมันในมื้ออาหารยังช่วยให้ลำไส้เล็กดูดซึมวิตามิน A, D, E และ K",
        markers: [{ ...riskMarkers.intestine, detail: "เมื่อมีไขมันในมื้ออาหาร ลำไส้เล็กดูดซึมวิตามิน A, D, E และ K ได้ง่ายขึ้น" }],
        source: ["ไขมันในอาหาร · MedlinePlus", "https://medlineplus.gov/ency/patientinstructions/000104.htm"],
      },
      {
        label: "ใยอาหาร", effect: "ช่วยให้ขับถ่ายง่ายขึ้น", unit: "กรัม",
        key: "fiber", sampleAmount: 16,
        shortTerm: "ใยอาหารบางชนิดช่วยอุ้มน้ำและเพิ่มปริมาตรอุจจาระเมื่ออาหารผ่านลำไส้ ผลต่อการขับถ่ายขึ้นกับน้ำที่ดื่มด้วย",
        usualLongTerm: "การได้รับใยอาหารพร้อมน้ำเพียงพอเป็นประจำช่วยให้ขับถ่ายสม่ำเสมอ",
        low: "ถ้ากินใยอาหารน้อยเป็นประจำ อุจจาระอาจแข็งและขับถ่ายยากขึ้น ปริมาณน้ำที่ดื่มก็มีส่วน",
        summary: "ใยอาหารจากพืชช่วยให้อุจจาระนิ่มและขับถ่ายง่ายขึ้น โดยเฉพาะเมื่อดื่มน้ำเพียงพอ",
        markers: [{ organ: "colon", name: "ลำไส้ใหญ่", point: [261, 373], label: [326, 370], detail: "ใยอาหารบางชนิดช่วยเพิ่มปริมาตรอุจจาระ ทำให้ลำไส้ใหญ่เคลื่อนอุจจาระได้ง่ายขึ้น" }],
        source: ["ใยอาหารและการขับถ่าย · NIDDK", "https://www.niddk.nih.gov/health-information/digestive-diseases/constipation/eating-diet-nutrition"],
      },
      {
        label: "วิตามินเอ", effect: "ช่วยให้มองเห็นในที่แสงน้อย", unit: "ไมโครกรัม RAE",
        key: "vitaminA", sampleAmount: 750,
        shortTerm: "ร่างกายใช้วิตามินเอที่สะสมไว้ในตับได้ ปริมาณที่กินวันเดียวจึงบอกได้ยากว่าจะมีผลต่อการมองเห็นหรือไม่",
        usualLongTerm: "การได้รับวิตามินเอเพียงพอต่อเนื่องช่วยรักษาการมองเห็นในที่แสงน้อย",
        low: "ถ้าได้รับวิตามินเอไม่พอต่อเนื่องจนเกิดภาวะขาด การมองเห็นในที่แสงน้อยอาจแย่ลง",
        summary: "วิตามินเอช่วยให้จอประสาทตาทำงานและมองเห็นในที่แสงน้อย",
        markers: [{ ...riskMarkers.eyes, detailName: "ดวงตา", detail: "จอประสาทตาใช้สารที่สร้างจากวิตามินเอในการรับแสง" }],
        source: ["วิตามินเอ · NIH", "https://ods.od.nih.gov/factsheets/VitaminA-Consumer/"],
      },
      {
        label: "แคลเซียม", effect: "เป็นส่วนประกอบของกระดูกและฟัน", unit: "มก.",
        key: "calcium", sampleAmount: 900,
        shortTerm: "ร่างกายควบคุมระดับแคลเซียมในเลือดเพื่อให้ประสาทและกล้ามเนื้อทำงานได้ ความแข็งแรงของกระดูกดูจากอาหารวันเดียวไม่ได้",
        usualLongTerm: "การได้รับแคลเซียมเพียงพอเป็นประจำช่วยรักษาโครงสร้างกระดูก",
        low: "ถ้าได้รับแคลเซียมไม่พอต่อเนื่อง ร่างกายอาจดึงแคลเซียมจากกระดูกมาใช้ ส่งผลให้กระดูกบางลงในระยะยาว",
        summary: "ร่างกายใช้แคลเซียมเป็นส่วนประกอบของกระดูกและฟัน",
        markers: [{ ...riskMarkers.bone, detail: "กระดูกสะสมแคลเซียมไว้ในโครงสร้าง ทำให้กระดูกแข็งแรง" }],
        source: ["แคลเซียม · NIH", "https://ods.od.nih.gov/factsheets/Calcium-Consumer/"],
      },
      {
        key: "sodium", label: "โซเดียม", unit: "มก.", sampleAmount: 2600,
        shortTerm: "ไตช่วยปรับปริมาณโซเดียมและน้ำในร่างกาย หลังมื้อเค็มร่างกายอาจกักน้ำมากขึ้น",
        effect: "เกี่ยวข้องกับความดันเลือด",
        summary: "โซเดียมมีส่วนช่วยรักษาสมดุลของเหลวและการส่งสัญญาณประสาท",
        markers: [
          { ...riskMarkers.vessels, detail: "เมื่อความดันเลือดสูง ผนังหลอดเลือดต้องรับแรงดันมากขึ้น" },
          { ...riskMarkers.heart, detail: "ถ้าความดันเลือดสูงต่อเนื่อง หัวใจต้องออกแรงสูบฉีดมากขึ้น" },
        ],
        sources: [
          ["โซเดียมกับสมดุลน้ำ · American Heart Association", "https://www.heart.org/en/healthy-living/healthy-eating/eat-smart/sodium/sodium-and-salt"],
          ["โซเดียมและความดันเลือด · WHO", "https://www.who.int/news-room/fact-sheets/detail/sodium-reduction"],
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
  input.id = "meal-" + stage.key;
  label.htmlFor = input.id;
  const reference = document.createElement("small");
  reference.id = input.id + "-reference";
  input.setAttribute("aria-describedby", reference.id);
  const field = document.createElement("div");
  field.className = "meal-nutrient";
  field.append(label, input, reference);
  document.querySelector("#meal-fields").append(field);
  return input;
});

const dailyReferences = new Map(dailyNutrientGroups.flatMap(group => group.nutrients.map(n => [n.name, n])));
const dailyFigure = habitLesson.querySelector(".habit-figure");
const dailyCopy = habitLesson.querySelector(".habit-copy");
let patternResults = [];
let lastSubmittedMeal;
let activePattern = null;
let overviewMarkers = [];
const diagramHitContext = document.createElement("canvas").getContext("2d");

function assessPattern(stage, amount, profile, macroEnergy) {
  const quantity = mealFormat.format(amount) + " " + stage.unit + "/วัน";
  const result = (status, reference, effect, attention = false, organ) =>
    ({ stage, organ, amount, benchmark: reference, status, reference: quantity + " · " + reference, effect, attention });
  if (stage.key === "sodium") {
    if (amount < 1500) return { needsContext: true, ...result("ต่ำกว่าค่าอ้างอิง", "AI 1,500 มก./วัน",
      "ตรวจว่ารวมโซเดียมจากอาหาร น้ำปลา ซอส และเครื่องปรุงแล้ว การประเมินสมดุลโซเดียมต้องพิจารณาการสูญเสียทางเหงื่อและปัจจัยอื่นด้วย") };
    const high = amount >= 2000;
    return result(high ? "ถึงหรือเกินเกณฑ์จำกัด" : "ต่ำกว่าเกณฑ์จำกัด", "WHO แนะนำต่ำกว่า 2,000 มก./วัน",
      high ? "ถ้ากินโซเดียมสูงเป็นประจำ ความดันเลือดอาจสูงขึ้น ทำให้หัวใจและหลอดเลือดรับภาระมากขึ้น" : "การจำกัดโซเดียมช่วยลดความเสี่ยงความดันเลือดสูง", high);
  }
  if (stage.key === "fat") {
    if (!(macroEnergy > 0)) return { needsContext: true, ...result("ยังเทียบสัดส่วนไม่ได้", "ต้องทราบพลังงานจากอาหารหลักทั้งสามชนิด",
      "ต้องมีปริมาณคาร์โบไฮเดรต โปรตีน และไขมันครบ และมีพลังงานรวมมากกว่าศูนย์ จึงจะเทียบสัดส่วนไขมันได้") };
    const share = amount * 9 / macroEnergy * 100;
    const reference = "ประมาณ " + mealFormat.format(share) + "% ของพลังงาน · ช่วงอ้างอิง 20–35%";
    if (share < 20) return result("ต่ำกว่าช่วงอ้างอิง", reference, stage.low, true);
    if (share > 35) return result("สูงกว่าช่วงอ้างอิง", reference, "มื้อต่าง ๆ ให้พลังงานจากไขมันในสัดส่วนสูง ผลต่อหัวใจขึ้นกับชนิดไขมันด้วย โดยเฉพาะสัดส่วนของไขมันอิ่มตัว", true, riskMarkers.heart);
    return result("อยู่ในช่วงอ้างอิง", reference, stage.summary);
  }
  const ref = dailyReferences.get(stage.label);
  const target = dailyNutrientAmount(ref, profile);
  const reference = ref.type + " " + mealFormat.format(target) + " " + stage.unit + "/วัน";
  if (amount < target) return result("ต่ำกว่าค่าอ้างอิง", reference, stage.low, true);
  const calciumLimit = profile.age < 51 ? 2500 : 2000;
  if (stage.key === "calcium" && amount > calciumLimit) {
    return result("เกินขีดจำกัดสูงสุด", "ขีดจำกัดตามวัย " + mealFormat.format(calciumLimit) + " มก./วัน", "แคลเซียมรวมจากอาหารและอาหารเสริมสูงกว่าขีดจำกัดตามวัย การได้มากเกินต่อเนื่อง โดยเฉพาะจากอาหารเสริม อาจเพิ่มความเสี่ยงนิ่วในไต", true, riskMarkers.kidneys);
  }
  if (stage.key === "vitaminA" && amount > 3000) {
    return result("ควรดูแหล่งวิตามินเอ", reference, "ถ้าส่วนที่เป็นวิตามินเอสำเร็จรูปเกิน 3,000 ไมโครกรัม RAE ต่อวันต่อเนื่อง อาจเป็นอันตรายต่อตับ จึงต้องรู้แหล่งที่มาก่อนประเมินความเสี่ยงนี้", true, riskMarkers.liver);
  }
  if (macroEnergy > 0 && (stage.key === "carbs" || stage.key === "protein")) {
    const share = amount * stage.kcalPerGram / macroEnergy * 100;
    const upper = stage.key === "carbs" ? 65 : 35;
    if (share > upper) return result("สัดส่วนพลังงานสูงกว่าช่วงอ้างอิง", reference + " · พลังงาน " + mealFormat.format(share) + "% (ขอบบน " + upper + "%)",
      "สารอาหารชนิดนี้ให้พลังงานประมาณ " + mealFormat.format(share) + "% ของพลังงานที่กรอก สูงกว่าขอบบนของช่วงอ้างอิง (" + upper +
      "%) ถ้ากินแบบนี้เป็นประจำ สารอาหารหลักชนิดอื่นอาจมีสัดส่วนน้อยลง ผลขึ้นกับพลังงานรวมและอาหารที่เลือก", true);
  }
  return result("ถึงค่าอ้างอิง", reference, stage.summary);
}

function renderDailyCalculations(stages, amounts, profile, energy) {
  const fmt = value => mealFormat.format(value);
  const sex = profile.sex === "male" ? "ชาย" : "หญิง";
  const band = profile.age < 51 ? "19–50 ปี" : profile.age < 71 ? "51–70 ปี" : "71 ปีขึ้นไป";
  const macros = stages.filter(stage => stage.kcalPerGram);
  const energyTerms = macros.map(stage => fmt(amounts[stages.indexOf(stage)]) + " × " + stage.kcalPerGram);
  const rows = stages.map((stage, index) => {
    const amount = amounts[index];
    const entered = Number.isFinite(amount);
    const unit = stage.unit + "/วัน";
    const intake = entered ? "ที่กรอก " + fmt(amount) + " " + unit : "ยังไม่ได้กรอกปริมาณที่กิน";
    if (stage.key === "fat") {
      let detail = "ช่วงอ้างอิงของผู้ใหญ่คือ 20–35% ของพลังงาน ";
      if (energy > 0) {
        detail += "พลังงานจากคาร์โบไฮเดรต โปรตีน และไขมันที่กรอก = " + energyTerms.join(" + ") +
          " = " + fmt(energy) + " kcal/วัน เมื่อเทียบกับพลังงานนี้ ช่วงไขมัน = " + fmt(energy) +
          " × (20–35%) ÷ 9 ≈ " + fatGramRange(energy) +
          " กรัม/วัน · " + intake + " คิดเป็น " + fmt(amount * 9 / energy * 100) + "%";
      } else {
        detail += intake + " · การแปลงเป็นกรัมต้องกรอกสารอาหารหลักทั้งสามชนิดและมีพลังงานรวมมากกว่าศูนย์";
      }
      return { name: stage.label, detail };
    }
    const ref = dailyReferences.get(stage.label);
    const target = dailyNutrientAmount(ref, profile);
    let rule = "จากตารางผู้ใหญ่";
    if (stage.key === "protein") rule = "น้ำหนัก " + fmt(profile.weight) + " กก. × 0.8 กรัม/กก./วัน";
    if (stage.key === "fiber" || stage.key === "calcium") rule = "จากตารางสำหรับ" + sex + "อายุ " + band;
    if (stage.key === "vitaminA") rule = "จากตารางสำหรับ" + sex + "วัยผู้ใหญ่";
    let detail = rule + " = " + fmt(target) + " " + unit + " (" + ref.type + ") · " + intake;
    if (stage.key === "sodium") detail += " · WHO แนะนำให้กินต่ำกว่า 2,000 มก./วัน";
    if (stage.key === "calcium") detail += " · ขีดจำกัดสูงสุดตามวัย " + fmt(profile.age < 51 ? 2500 : 2000) + " มก./วัน";
    if (stage.key === "vitaminA") detail += " · ขีดจำกัด 3,000 ไมโครกรัม RAE/วัน ใช้เฉพาะวิตามินเอสำเร็จรูป";
    if (entered && energy > 0 && stage.kcalPerGram) {
      const range = stage.key === "carbs" ? "45–65%" : "10–35%";
      detail += " · สัดส่วนพลังงาน = " + fmt(amount) + " × " + stage.kcalPerGram + " ÷ " +
        fmt(energy) + " × 100 ≈ " + fmt(amount * stage.kcalPerGram / energy * 100) + "% (ช่วงอ้างอิง " + range + ")";
    }
    return { name: stage.label, detail };
  });
  renderIssueSteps(document.querySelector("#daily-calculations"), rows);
}

function readMealFields() {
  const fields = mealForm.elements;
  const profile = { age: fields.age.valueAsNumber, sex: fields.sex.value, weight: fields.weight.valueAsNumber };
  const stages = healthyHabits.food.stages;
  const amounts = mealInputs.map(input => input.valueAsNumber);
  const energy = stages.reduce((sum, stage, index) => {
    if (!stage.kcalPerGram) return sum;
    return mealInputs[index].validity.valid ? sum + amounts[index] * stage.kcalPerGram : NaN;
  }, 0);
  return { stages, amounts, profile, energy };
}

function inlineMealReferences({ stages, profile, energy }) {
  const fields = mealForm.elements;
  stages.forEach((stage, index) => {
    const hint = mealInputs[index].nextElementSibling;
    if (!fields.age.validity.valid) {
      hint.textContent = "กรอกอายุ 19–120 ปีเพื่อดูเกณฑ์";
      return;
    }
    if (stage.key === "protein" && !fields.weight.validity.valid) {
      hint.textContent = "กรอกน้ำหนักตัวเพื่อดูปริมาณที่แนะนำ";
      return;
    }
    if (stage.key === "fat") {
      hint.textContent = energy > 0
        ? "ช่วงอ้างอิง ≈ " + fatGramRange(energy) + " กรัม/วัน (20–35% ของพลังงานที่กรอก)"
        : "ช่วงอ้างอิง 20–35% ของพลังงานต่อวัน";
      return;
    }
    const ref = dailyReferences.get(stage.label);
    const amount = mealFormat.format(dailyNutrientAmount(ref, profile));
    const prefix = ref.type === "AI" ? "ค่าอ้างอิง " : "แนะนำ ";
    hint.textContent = prefix + amount + " " + stage.unit + "/วัน";
    if (stage.key === "sodium") hint.textContent += " · WHO แนะนำต่ำกว่า 2,000 มก./วัน";
  });
}

function fatGramRange(energy) {
  return mealFormat.format(energy * .2 / 9) + "–" + mealFormat.format(energy * .35 / 9);
}

function readPattern() {
  const data = readMealFields();
  inlineMealReferences(data);
  const { stages, amounts, profile, energy } = data;
  patternResults = stages.flatMap((stage, i) => Number.isFinite(amounts[i])
    ? [assessPattern(stage, amounts[i], profile, energy)] : []);
  patternResults.sort((a, b) => Number(b.attention) - Number(a.attention));
  activePattern = null;
  renderDailyCalculations(stages, amounts, profile, energy);
  document.querySelector("#daily-profile").textContent = (profile.sex === "male" ? "ชาย" : "หญิง") +
    " อายุ " + profile.age + " ปี น้ำหนัก " + profile.weight + " กก.";
  return { profile, rows: patternResults, energy };
}

function patternMarkers(row) {
  // Blood transports nutrients to their destinations. Sodium also affects the vessels themselves.
  return row.organ ? [row.organ] : row.stage.markers.filter(marker => marker.name !== riskMarkers.blood.name);
}

function mealOrganGroups(rows) {
  const groups = new Map();
  for (const row of rows.filter(row => row.attention)) {
    for (const marker of patternMarkers(row)) {
      if (!groups.has(marker.organ)) groups.set(marker.organ, { marker, rows: [] });
      groups.get(marker.organ).rows.push(row);
    }
  }
  return groups;
}

function renderMealComparison(before, after) {
  const panel = document.querySelector("#meal-comparison");
  panel.hidden = false;
  if (!before) {
    document.querySelector("#meal-organ-changes").replaceChildren();
    document.querySelector("#meal-changes").textContent = "ใช้ผลนี้เป็นรอบแรก ลองปรับค่าแล้วกดคำนวณอีกครั้งเพื่อดูว่าอวัยวะใดเปลี่ยน";
    return;
  }
  const changes = [];
  const fmt = number => mealFormat.format(number);
  for (const [key, label, unit] of [["age", "อายุ", "ปี"], ["weight", "น้ำหนัก", "กก."], ["sex", "เพศที่ใช้เทียบเกณฑ์", ""]]) {
    if (before.profile[key] === after.profile[key]) continue;
    const value = p => key === "sex" ? (p.sex === "male" ? "ชาย" : "หญิง") : fmt(p[key]);
    changes.push(label + " " + value(before.profile) + " → " + value(after.profile) + " " + unit);
  }
  for (const stage of healthyHabits.food.stages) {
    const previous = before.rows.find(row => row.stage === stage);
    const current = after.rows.find(row => row.stage === stage);
    if (previous?.amount === current?.amount) continue;
    const value = row => row ? fmt(row.amount) + " " + stage.unit : "ไม่ได้กรอก";
    changes.push(stage.label + " " + value(previous) + " → " + value(current));
  }
  document.querySelector("#meal-changes").textContent = changes.length
    ? changes.join(" • ") : "ข้อมูลที่กรอกเหมือนรอบก่อน ผลบนแผนภาพจึงเหมือนเดิม";
  const list = document.querySelector("#meal-organ-changes");
  list.replaceChildren();
  const oldGroups = mealOrganGroups(before.rows);
  const newGroups = mealOrganGroups(after.rows);
  const ids = [...new Set([...oldGroups.keys(), ...newGroups.keys()])];
  const retained = id => oldGroups.has(id) && newGroups.has(id);
  ids.sort((a, b) => Number(retained(a)) - Number(retained(b)));
  for (const id of ids) {
    const prior = oldGroups.get(id);
    const next = newGroups.get(id);
    const reasons = [];
    for (const row of next?.rows ?? []) {
      reasons.push(row.stage.label + row.status + " (" + row.reference + ")");
    }
    for (const row of prior?.rows ?? []) {
      if (next?.rows.some(current => current.stage === row.stage)) continue;
      const current = after.rows.find(current => current.stage === row.stage);
      let reason = "รอบนี้เว้นช่องว่าง จึงยังประเมินไม่ได้";
      if (current) {
        reason = current.status + " (" + current.reference + ")";
        if (current.attention) reason += " รอบนี้เกี่ยวข้องกับ" + patternMarkers(current).map(marker => marker.name).join("และ");
        if (row.status === "สัดส่วนพลังงานสูงกว่าช่วงอ้างอิง" && !(after.energy > 0)) reason += " แต่ข้อมูลยังไม่พอเทียบสัดส่วนพลังงาน";
      }
      reasons.push(row.stage.label + "ที่เคยทำให้เน้นอวัยวะนี้ · " + reason);
    }
    const item = document.createElement("li");
    const title = document.createElement("strong");
    title.textContent = (next ?? prior).marker.name + " · " + (next ? (prior ? "ยังเน้นอยู่" : "เน้นเพิ่ม") : "เลิกเน้นในรอบนี้");
    item.append(title, document.createTextNode(reasons.join(" • ")));
    list.append(item);
  }
  if (!ids.length && changes.length) {
    document.querySelector("#meal-changes").append(" · ทั้งสองรอบไม่มีอวัยวะที่เข้าเกณฑ์เน้นจากข้อมูลที่ประเมินได้");
  }
}

function mealTimeEffects(row) {
  const block = document.createElement("div");
  block.className = "meal-time-effects";
  const periods = row.needsContext ? [["ข้อมูลที่ต้องดูเพิ่ม", row.effect]] : [
    ["ระยะสั้น", row.stage.shortTerm],
    ["ระยะยาว หากกินแบบนี้เป็นประจำ", row.attention ? row.effect : (row.stage.usualLongTerm ?? row.effect)],
  ];
  for (const [label, text] of periods) {
    const line = document.createElement("p");
    const term = document.createElement("strong");
    term.textContent = label;
    line.append(term, document.createTextNode(text));
    block.append(line);
  }
  return block;
}

function renderMealImpacts() {
  const cards = document.querySelector("#meal-impacts");
  const allWithin = patternResults.every(row => !row.attention && !row.needsContext);
  const supported = [];
  cards.replaceChildren();
  for (const row of patternResults) {
    if (!allWithin && !row.attention && !row.needsContext) {
      supported.push(row.stage.label + " (" + row.status + ")");
      continue;
    }
    const card = document.createElement("li");
    card.dataset.tone = row.attention ? "review" : row.needsContext ? "incomplete" : "within";
    const title = document.createElement("h4");
    title.textContent = row.stage.label + " · " + row.status;
    const amounts = document.createElement("small");
    amounts.textContent = "ที่กรอก " + row.reference;
    const effect = document.createElement("p");
    if (row.attention) {
      const organ = document.createElement("strong");
      organ.textContent = patternMarkers(row).map(marker => marker.name).join("และ");
      effect.append(organ);
    }
    card.append(title, amounts);
    if (row.attention) card.append(effect);
    card.append(mealTimeEffects(row));
    cards.append(card);
  }
  const note = document.querySelector("#meal-impact-note");
  const missing = healthyHabits.food.stages.filter(stage => !patternResults.some(row => row.stage === stage));
  note.replaceChildren();
  if (allWithin || supported.length) {
    const line = document.createElement("p");
    line.textContent = allWithin ? "จากรายการที่ประเมินได้ ยังไม่พบปริมาณที่ต้องเฝ้าระวังตามเกณฑ์นี้"
      : "รายการที่เข้าเกณฑ์ที่ใช้เปรียบเทียบ · " + supported.join(" • ");
    note.append(line);
  }
  if (missing.length) {
    const line = document.createElement("p");
    line.textContent = "ยังไม่ได้ประเมิน เพราะเว้นช่องว่าง · " + missing.map(stage => stage.label).join(" • ");
    note.append(line);
  }

}

function renderPatternOverview() {
  const groups = mealOrganGroups(patternResults);
  const findings = patternResults.filter(row => row.attention);
  document.querySelector("#daily-nutrient-times").replaceChildren();
  habitDetails.replaceChildren();
  habitBodySources.replaceChildren();
  document.querySelector("#daily-reference").textContent = "";
  const missing = healthyHabits.food.stages.length - patternResults.length;
  habitSummary.textContent = (findings.length
    ? "มีสารอาหารที่ควรดูเพิ่มเติม " + findings.length + " รายการ ได้แก่ " + findings.map(row => row.stage.label).join(" • ") +
      " แตะอวัยวะหรือป้ายชื่อบนภาพเพื่อดูผลที่อาจเกิดขึ้นหากกินแบบนี้เป็นประจำ"
    : "จากรายการที่ประเมินได้ ยังไม่พบประเด็นที่ต้องเน้นบนภาพ") +
    (missing ? " · ยังไม่ได้กรอก " + missing + " รายการ" : "") +
    (patternResults.some(row => row.status === "ยังเทียบสัดส่วนไม่ได้") ? " · ยังเทียบสัดส่วนไขมันไม่ได้" : "");
  function explain({ marker, rows }) {
    const labels = habitLabels.querySelectorAll(".route-destinations button");
    for (const label of labels) label.setAttribute("aria-pressed", String(label.textContent === marker.name));
    renderIssueSteps(habitDetails, rows.map(row => ({
      name: marker.name + " · " + row.stage.label,
      detail: row.status + " · " + row.reference +
        (row.stage.key === "sodium" ? " " + marker.detail : ""),
    })));
    [...habitDetails.querySelectorAll("dd")].forEach((element, index) => element.append(mealTimeEffects(rows[index])));
    renderHabitSources(rows.flatMap(row => row.stage.sources ?? [row.stage.source]));
    habitDetails.tabIndex = -1;
    habitDetails.focus({ preventScroll: true });
    habitDetails.scrollIntoView({ block: "nearest" });
  }
  overviewMarkers = [...groups.values()].map(group => ({ ...group.marker, onSelect: () => explain(group) }));
  habitDiagramContext.canvas.setAttribute("aria-label", "ภาพรวมอวัยวะที่เกี่ยวข้อง " + overviewMarkers.map(marker => marker.name).join(" "));
  renderIssueDiagram(habitDiagramContext, habitLabels, overviewMarkers, [], "#964610", habitDetails);
  for (const label of habitLabels.querySelectorAll(".route-destinations button")) label.setAttribute("aria-pressed", "false");
}

dailyFigure.querySelector(".issue-diagram").addEventListener("click", event => {
  if (!overviewMarkers.length || event.target.closest("button")) return;
  const rect = habitDiagramContext.canvas.getBoundingClientRect();
  const x = (event.clientX - rect.left) * anatomyWidth / rect.width;
  const y = (event.clientY - rect.top) * anatomyHeight / rect.height;
  const marker = overviewMarkers.find(({ organ, point }) => {
    const { path, width } = highlightPaths.get(organ);
    diagramHitContext.lineWidth = (width ?? 0) + 5;
    return Math.hypot(x - point[0], y - point[1]) <= 8 ||
      (!width && diagramHitContext.isPointInPath(path, x, y)) || diagramHitContext.isPointInStroke(path, x, y);
  });
  marker?.onSelect();
});

const phoneMealLayout = window.matchMedia("(max-width: 700px)");
const mealMobileNav = document.querySelector("#meal-mobile-nav");

function showMealView(view, jump = false) {
  habitLesson.dataset.mealView = view;
  for (const button of mealMobileNav.querySelectorAll("button")) {
    button.setAttribute("aria-pressed", String(button.dataset.mealView === view));
    button.disabled = button.dataset.mealView !== "inputs" && !patternResults.length;
  }
  if (jump && phoneMealLayout.matches) {
    const active = mealMobileNav.querySelector('[aria-pressed="true"]');
    active.focus({ preventScroll: true });
    habitLesson.scrollIntoView({ block: "start" });
  }
}

for (const button of mealMobileNav.querySelectorAll("button")) {
  button.addEventListener("click", () => showMealView(button.dataset.mealView, true));
}

function renderPattern() {
  const ready = patternResults.length > 0;
  mealResults.hidden = dailyFigure.hidden = dailyCopy.hidden = !ready;
  const group = document.querySelector("#meal-breakdown");
  group.replaceChildren();
  overviewMarkers = [];
  showMealView(ready ? habitLesson.dataset.mealView : "inputs");
  if (!ready) return;
  renderMealImpacts();
  const buttons = patternResults.map((row, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "daily-finding";
    button.dataset.attention = String(row.attention);
    button.setAttribute("aria-controls", "habit-anatomy habit-stage-summary");
    const title = document.createElement("strong");
    title.textContent = row.stage.label;
    const status = document.createElement("span");
    status.textContent = row.status;
    button.append(title, status);
    button.addEventListener("click", () => {
      select(index);
      if (phoneMealLayout.matches) showMealView("body", true);
    });
    return button;
  });
  const overview = document.createElement("button");
  overview.type = "button";
  overview.className = "daily-finding";
  overview.textContent = "ภาพรวมทุกอวัยวะ";
  overview.addEventListener("click", () => {
    select(null);
    if (phoneMealLayout.matches) showMealView("body", true);
  });
  function select(index) {
    activePattern = index;
    buttons.forEach((button, i) => button.setAttribute("aria-pressed", String(i === index)));
    overview.setAttribute("aria-pressed", String(index === null));
    if (index === null) {
      renderPatternOverview();
      return;
    }
    const { stage, effect, status, organ, reference } = patternResults[index];
    document.querySelector("#daily-reference").textContent = reference;
    const selectedStage = { ...stage, summary: stage.label + " · " + status };
    if (organ) {
      selectedStage.markers = [{ ...organ, detail: effect }];
      selectedStage.routes = [];
    }
    renderHabitStage(healthyHabits.food, selectedStage);
    document.querySelector("#daily-nutrient-times").append(mealTimeEffects(patternResults[index]));
  }
  group.append(overview, ...buttons);
  select(activePattern);
}

mealForm.addEventListener("input", () => {
  inlineMealReferences(readMealFields());
  patternResults = [];
  renderPattern();
  mealMessage.textContent = "กดคำนวณเพื่อดูผลจากข้อมูลใหม่";
});
mealForm.addEventListener("submit", event => {
  event.preventDefault();
  const submitted = readPattern();
  if (submitted.rows.length) {
    renderMealComparison(lastSubmittedMeal, submitted);
    lastSubmittedMeal = submitted;
  }
  document.querySelector("#meal-choices").open = false;
  renderPattern();
  mealMessage.textContent = patternResults.length ? "" : "กรอกปริมาณสารอาหารอย่างน้อยหนึ่งช่อง";
  if (patternResults.length) {
    showMealView("results", true);
    if (!phoneMealLayout.matches) document.querySelector("#meal-result-title").focus();
  } else mealInputs[0].focus();
});

function renderHabitStage(habit, stage) {
  document.querySelector("#daily-nutrient-times").replaceChildren();
  overviewMarkers = [];
  habitSummary.textContent = stage.summary;
  const names = stage.markers.map(({ name }) => name).join(" และ");
  habitDiagramContext.canvas.setAttribute("aria-label", habit.title + " · " + stage.label + " · " + names);
  renderIssueSteps(habitDetails, stage.markers);
  renderIssueDiagram(habitDiagramContext, habitLabels, stage.markers, stage.routes ?? [], habit.color, habitDetails);

  renderHabitSources(stage.sources ?? [stage.source]);
}

function renderHabitSources(sources) {
  habitBodySources.replaceChildren(...sources.map(([label, url]) => {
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
  document.querySelector("#daily-reference").hidden = id !== "food";
  document.querySelector("#daily-method").hidden = id !== "food";
  habitAction.textContent = habit.title;
  setIssueTone(habitLesson, habit);
  for (const button of habitButtons) button.setAttribute("aria-pressed", String(button.dataset.habit === id));
  for (const section of habitGuidance) section.hidden = section.dataset.habitGuidance !== id;

  habitSteps.hidden = id === "food";
  if (id === "food") {
    renderPattern();
    return;
  }
  mealResults.hidden = true;
  dailyFigure.hidden = dailyCopy.hidden = false;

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

readPattern();
showHealthyHabit("food");
