const bodyCompositionInputs = {
  "fat-percent": {
    label: "ไขมันในร่างกาย (%)", example: "เช่น 25",
    fatMass: (value, weight) => weight * value / 100,
  },
  "fat-mass": {
    label: "มวลไขมัน (กก.)", example: "เช่น 15.75",
    fatMass: (value) => value,
  },
  "fat-free-mass": {
    label: "มวลไร้ไขมัน (กก.)", example: "เช่น 47.25",
    fatMass: (value, weight) => weight - value,
  },
};

const nutrientExamples = {
  protein: {
    role: "ร่างกายใช้โปรตีนสร้างและซ่อมแซมกล้ามเนื้อ รวมทั้งสร้างเอนไซม์และโปรตีนชนิดอื่น",
    low: "ถ้าได้รับไม่พอเป็นเวลานาน ร่างกายอาจรักษามวลกล้ามเนื้อและซ่อมแซมเนื้อเยื่อได้ยากขึ้น",
  },
  iron: {
    upper: () => 45,
    role: "ธาตุเหล็กเป็นส่วนประกอบของฮีโมโกลบินในเม็ดเลือดแดง ซึ่งพาออกซิเจนไปยังเนื้อเยื่อ",
    low: "ถ้าได้รับไม่พอเป็นเวลานาน เหล็กสะสมอาจลดลงจนกระทบการสร้างเม็ดเลือดแดง",
  },
  calcium: {
    upper: ({ age }) => age <= 50 ? 2500 : 2000,
    role: "แคลเซียมช่วยรักษาความแข็งแรงของกระดูกและฟัน และช่วยให้กล้ามเนื้อหดตัว",
    low: "ถ้าได้รับไม่พอเป็นเวลานาน ร่างกายอาจดึงแคลเซียมจากกระดูกมารักษาระดับในเลือด",
  },
  vitaminC: {
    upper: () => 2000,
    role: "วิตามินซีช่วยสร้างคอลลาเจนที่ใช้ในผิวหนังและการสมานแผล และช่วยดูดซึมเหล็กจากพืช",
    low: "ถ้าได้รับไม่พอเป็นเวลานาน การสร้างคอลลาเจนและการสมานแผลอาจได้รับผลกระทบ",
  },
};

const impactOverview = document.querySelector("#food-overview");
const impactProfile = document.querySelector("#impact-profile");
const impactAge = document.querySelector("#impact-age");
const impactSex = document.querySelector("#impact-sex");
const impactWeight = document.querySelector("#impact-weight");
const impactHeight = document.querySelector("#impact-height");
const impactActivity = document.querySelector("#impact-activity");
const activityHelp = document.querySelector("#impact-activity-help");
const impactCompositionKind = document.querySelector("#impact-composition-kind");
const impactCompositionValue = document.querySelector("#impact-composition-value");
const impactCompositionLabel = document.querySelector("#impact-composition-label");
const impactComposition = document.querySelector("#impact-composition");
const energyMethod = document.querySelector("#energy-method");
const energyBreakdown = document.querySelector("#energy-breakdown");
const energyFields = impactProfile.querySelectorAll("[data-energy-field]");
const energyIntro = document.querySelector("#energy-intro");
const nutritionIntro = document.querySelector("#nutrition-intro");
const nutritionTargets = document.querySelector("#nutrition-targets");
const nutritionTargetsProfile = document.querySelector("#nutrition-targets-profile");
const nutrientReferenceTables = document.querySelector("#nutrient-reference-tables");
const energyCalculator = document.querySelector("#energy-calculator");
const nutritionCalculator = document.querySelector("#nutrition-calculator");
const nutritionNext = document.querySelector("#nutrition-next");
const calorieInput = document.querySelector("#impact-calories");
const calorieResult = document.querySelector("#calorie-result");
const calorieExample = document.querySelector("#calorie-example");
const calorieDifference = document.querySelector("#calories-difference");
const calorieDifferenceValue = calorieDifference.querySelector("b");
const nutrientSelect = document.querySelector("#impact-nutrient");
const nutrientInput = document.querySelector("#nutrient-intake");
const nutrientRole = document.querySelector("#nutrient-role");
const nutrientIntakeLabel = document.querySelector("#nutrient-intake-label");
const nutrientLimit = document.querySelector("#nutrient-limit");
const impactNumber = new Intl.NumberFormat("th-TH", { maximumFractionDigits: 1 });
const nutrientAmounts = new Map();

function comparisonElements(name, first, second, status, explanation) {
  const chart = document.querySelector(name);
  return {
    chart,
    bars: [...chart.querySelectorAll("i")],
    values: [document.querySelector(first), document.querySelector(second)],
    status: document.querySelector(status),
    explanation: document.querySelector(explanation),
  };
}

const calorieComparison = comparisonElements(
  "#energy-comparison", "#calories-value", "#expenditure-value", "#calories-status", "#calories-explanation",
);
const nutrientComparison = comparisonElements(
  "#nutrition-comparison", "#nutrient-reference", "#nutrient-total", "#nutrient-status", "#nutrient-explanation",
);

function updateImpactComparison(comparison, reference, intake, unit, heading, description) {
  const { chart, bars, values, status, explanation } = comparison;
  chart.hidden = ![reference, intake].some(Number.isFinite);
  if (!chart.hidden) {
    const scale = Math.max(...[reference, intake].filter(Number.isFinite)) || 1;
    [reference, intake].forEach((value, index) => {
      bars[index].parentElement.hidden = !Number.isFinite(value);
      if (!Number.isFinite(value)) return;
      values[index].textContent = impactNumber.format(value) + " " + unit + "/วัน";
      bars[index].style.setProperty("--bar-width", (value / scale * 100) + "%");
    });
  }
  status.textContent = heading;
  explanation.textContent = description;
}

function readImpactProfile() {
  return {
    sex: impactSex.value,
    age: impactAge.valueAsNumber,
    weight: impactWeight.valueAsNumber,
    height: impactHeight.valueAsNumber,
  };
}

function renderCalorieResult(intake, expenditure, heading, description = "") {
  const difference = intake - expenditure;
  if (!Number.isFinite(expenditure)) calorieComparison.values[1].textContent = "—";
  calorieDifference.hidden = !Number.isFinite(difference);
  calorieExample.hidden = calorieDifference.hidden;
  calorieResult.dataset.balance = difference < 0 ? "below" : difference > 0 ? "above" : "equal";
  if (!calorieDifference.hidden) {
    const sign = difference < 0 ? "−" : difference > 0 ? "+" : "";
    calorieDifferenceValue.textContent = sign + impactNumber.format(Math.abs(difference));
    calorieExample.href = difference < 0 ? "#weight-loss" : difference > 0 ? "#weight-gain" : "#weight-maintain";
  }
  updateImpactComparison(calorieComparison, intake, expenditure, "kcal", heading, description);
}

function readFatMass(weight) {
  const hasValue = impactCompositionValue.value !== "" || impactCompositionValue.validity.badInput;
  impactComposition.hidden = !hasValue;
  if (!hasValue) return undefined;

  const input = bodyCompositionInputs[impactCompositionKind.value];
  const fatMass = input.fatMass(impactCompositionValue.valueAsNumber, weight);
  const valid = impactWeight.validity.valid && impactCompositionValue.validity.valid && fatMass > 0 && fatMass < weight;
  impactComposition.toggleAttribute("data-invalid", !valid);
  if (!valid) {
    impactComposition.textContent = impactCompositionKind.value === "fat-percent"
      ? "ตรวจสอบน้ำหนักและเปอร์เซ็นต์ไขมัน (มากกว่า 0 และน้อยกว่า 100) ตอนนี้ใช้สูตรพื้นฐาน"
      : "ตรวจสอบมวลที่กรอกให้มากกว่า 0 และน้อยกว่าน้ำหนักตัว ตอนนี้ใช้สูตรพื้นฐาน";
    return undefined;
  }
  impactComposition.textContent = "มวลไขมัน " + impactNumber.format(fatMass)
    + " กก. · มวลไร้ไขมัน " + impactNumber.format(weight - fatMass) + " กก.";
  return fatMass;
}

function restingEnergyFromComposition({ age, sex, weight }, fatMass) {
  // Müller et al. (2004), Table 7, Model 2, converted from MJ/day to kcal/day.
  const fatFreeMass = weight - fatMass;
  const sexFactor = sex === "male" ? 0.869 : 0;
  return (0.05192 * fatFreeMass + 0.04036 * fatMass + sexFactor - 0.01181 * age + 2.992) * 1000 / 4.184;
}

function restingEnergyFromProfile({ age, height, sex, weight }) {
  // Simplified Mifflin–St Jeor equation (1990), in kcal/day.
  const sexFactor = sex === "male" ? 5 : -161;
  return 10 * weight + 6.25 * height - 5 * age + sexFactor;
}

function updateEnergyComparison() {
  const profile = readImpactProfile();
  const fatMass = readFatMass(profile.weight);
  const useComposition = fatMass !== undefined;
  const [activity] = impactActivity.selectedOptions;
  activityHelp.textContent = activity.dataset.example;
  energyMethod.textContent = useComposition
    ? "สูตรตามองค์ประกอบร่างกาย · Müller และคณะ (2004)"
    : "สูตรพื้นฐาน · Mifflin–St Jeor (1990)";
  energyBreakdown.hidden = true;
  if (![impactAge, impactWeight].every((field) => field.validity.valid) || (!useComposition && !impactHeight.validity.valid)) {
    renderCalorieResult(NaN, NaN, useComposition ? "ตรวจสอบอายุของตัวอย่าง" : "ตรวจสอบอายุ น้ำหนัก และส่วนสูงเพื่อประมาณพลังงานที่ใช้");
    return;
  }
  const resting = useComposition ? restingEnergyFromComposition(profile, fatMass) : restingEnergyFromProfile(profile);
  const expenditure = Math.round(resting * Number(activity.value) / 10) * 10;
  if (!Number.isFinite(expenditure) || expenditure <= 0) {
    renderCalorieResult(NaN, NaN, "ตรวจสอบส่วนสูงและน้ำหนักของตัวอย่าง");
    return;
  }
  energyBreakdown.hidden = false;
  energyBreakdown.textContent = "ขณะพัก (1.0×) ประมาณ " + impactNumber.format(Math.round(resting))
    + " kcal/วัน × " + activity.value;
  if (!calorieInput.validity.valid) {
    renderCalorieResult(NaN, expenditure, "กรอก kcal ที่กินต่อวันเพื่อดูผลเปรียบเทียบ");
    return;
  }
  const intake = Number(calorieInput.valueAsNumber.toFixed(1));
  const difference = intake - expenditure;
  const [heading, description] = difference < 0
    ? ["กินต่ำกว่าค่าประมาณ", "ถ้ากินน้อยกว่าที่ร่างกายใช้จริงต่อเนื่อง น้ำหนักมีแนวโน้มลดลง"]
    : difference > 0
      ? ["กินสูงกว่าค่าประมาณ", "ถ้ากินมากกว่าที่ร่างกายใช้จริงต่อเนื่อง น้ำหนักมีแนวโน้มเพิ่มขึ้น"]
      : ["กินเท่ากับที่ใช้โดยประมาณ", "ถ้าได้และใช้พลังงานใกล้เคียงกันต่อเนื่อง น้ำหนักมักค่อนข้างคงที่"];
  renderCalorieResult(intake, expenditure, heading, description);
}

function buildNutrientTables() {
  return dailyNutrientGroups.flatMap(({ title, nutrients }) => {
    const table = document.createElement("table");
    table.className = "nutrient-table";
    table.createCaption().textContent = title;
    const heading = table.createTHead().insertRow();
    for (const label of ["สารอาหาร", "ปริมาณต่อวัน", "เกณฑ์"]) {
      const cell = document.createElement("th");
      cell.scope = "col";
      cell.textContent = label;
      heading.append(cell);
    }
    const body = table.createTBody();
    nutrientReferenceTables.append(table);
    return nutrients.map((nutrient) => {
      const row = body.insertRow();
      const name = document.createElement("th");
      name.scope = "row";
      name.textContent = nutrient.name;
      row.append(name);
      const value = document.createElement("strong");
      const unit = document.createElement("span");
      row.insertCell().append(value, unit);
      row.insertCell().textContent = nutrient.type;
      return { nutrient, value, unit };
    });
  });
}

const nutrientTargetRows = buildNutrientTables();

function updateNutrientTargets() {
  const profile = readImpactProfile();
  nutrientReferenceTables.hidden = !impactAge.validity.valid;
  if (nutrientReferenceTables.hidden) {
    nutritionTargetsProfile.textContent = "กรอกอายุตั้งแต่ 19 ถึง 120 ปีเพื่อดูค่าอ้างอิง";
    return;
  }
  const weightValid = impactWeight.validity.valid;
  const sexLabel = profile.sex === "male" ? "ชาย" : "หญิง";
  nutritionTargetsProfile.textContent = sexLabel + " · อายุ " + profile.age + " ปี · "
    + (weightValid ? "น้ำหนัก " + impactNumber.format(profile.weight) + " กก." : "กรอกน้ำหนักเพื่อคำนวณโปรตีน");
  if (!weightValid) profile.weight = NaN;
  for (const { nutrient, value, unit } of nutrientTargetRows) {
    const amount = dailyNutrientAmount(nutrient, profile);
    value.textContent = Number.isNaN(amount) ? "—" : typeof amount === "string" ? amount : impactNumber.format(amount);
    unit.textContent = Number.isNaN(amount) ? "" : " " + nutrient.unit;
  }
}

function nutrientReference() {
  const nutrient = dailyNutrientsById.get(nutrientSelect.value);
  const example = nutrientExamples[nutrient.id];
  const profile = readImpactProfile();
  const reference = dailyNutrientAmount(nutrient, profile);
  const upper = example.upper?.(profile);
  return { nutrient, example, reference, upper };
}

function updateNutrientComparison() {
  const { nutrient, example, reference, upper } = nutrientReference();
  const intake = nutrientInput.valueAsNumber;
  const unit = nutrient.unit;
  nutrientRole.textContent = example.role;
  nutrientIntakeLabel.textContent = "ปริมาณที่ได้รับ (" + unit + "/วัน)";
  nutrientLimit.textContent = upper
    ? "ขีดสูงสุดอ้างอิง (UL) " + impactNumber.format(upper) + " " + unit + "/วัน รวมอาหาร เครื่องดื่ม และอาหารเสริม"
    : "ค่าแนะนำโปรตีนในตัวอย่างคำนวณจาก 0.8 กรัมต่อน้ำหนัก 1 กก. ต่อวัน";
  if (!impactAge.validity.valid || (nutrientSelect.value === "protein" && !impactWeight.validity.valid)) {
    updateImpactComparison(nutrientComparison, NaN, NaN, unit, "ตรวจสอบอายุและน้ำหนักของตัวอย่าง", "");
    return;
  }
  if (!nutrientInput.validity.valid) {
    updateImpactComparison(nutrientComparison, reference, NaN, unit, "กรอกปริมาณที่ได้รับหรือเลือกตัวอย่างด้านบน", "");
    return;
  }
  let heading = "เท่ากับค่าแนะนำอ้างอิง";
  let description = "นี่คือปริมาณเฉลี่ยต่อวันที่ใช้เป็นเกณฑ์สำหรับผู้ใหญ่สุขภาพดีในกลุ่มนี้";
  if (intake < reference) {
    heading = "ต่ำกว่าค่าแนะนำอ้างอิง";
    description = example.low;
  } else if (upper && intake > upper) {
    heading = "สูงกว่าขีดสูงสุดอ้างอิง";
    description = "เมื่อได้รับเกินระดับนี้เป็นประจำ ความเสี่ยงต่อผลเสียจากสารอาหารชนิดนี้อาจเพิ่มขึ้น";
  } else if (intake > reference) {
    heading = "สูงกว่าค่าแนะนำอ้างอิง";
    description = upper ? "ปริมาณนี้ยังอยู่ในขีดสูงสุดอ้างอิงของสารอาหารชนิดนี้" : "ความต้องการโปรตีนจริงต่างกันได้ตามกิจกรรมและปัจจัยเฉพาะบุคคล";
  }
  updateImpactComparison(nutrientComparison, reference, intake, unit, heading, description);
}

function showFoodOverview(topic) {
  const energy = topic === "food-energy";
  impactOverview.hidden = !topic;
  if (!topic) return;
  impactOverview.dataset.topic = topic;
  energyIntro.hidden = energyCalculator.hidden = nutritionNext.hidden = !energy;
  nutritionIntro.hidden = nutritionTargets.hidden = nutritionCalculator.hidden = energy;
  for (const field of energyFields) field.hidden = !energy;
  if (energy) updateEnergyComparison();
  else {
    updateNutrientTargets();
    updateNutrientComparison();
  }
}

impactProfile.addEventListener("submit", (event) => event.preventDefault());
impactCompositionKind.addEventListener("input", () => {
  const input = bodyCompositionInputs[impactCompositionKind.value];
  impactCompositionLabel.textContent = input.label;
  impactCompositionValue.placeholder = input.example;
  impactCompositionValue.value = "";
});
impactProfile.addEventListener("input", () => {
  if (energyCalculator.hidden) {
    updateNutrientTargets();
    updateNutrientComparison();
  } else updateEnergyComparison();
});
calorieInput.addEventListener("input", updateEnergyComparison);
nutrientInput.addEventListener("input", () => {
  nutrientAmounts.set(nutrientSelect.value, nutrientInput.value);
  updateNutrientComparison();
});
nutrientSelect.addEventListener("change", () => {
  nutrientInput.value = nutrientAmounts.get(nutrientSelect.value) ?? "";
  updateNutrientComparison();
});
for (const button of document.querySelectorAll("[data-intake-example]")) {
  button.addEventListener("click", () => {
    const { reference } = nutrientReference();
    const factor = { below: 0.6, equal: 1, above: 1.3 }[button.dataset.intakeExample];
    nutrientInput.value = String(Math.round(reference * factor * 10) / 10);
    nutrientAmounts.set(nutrientSelect.value, nutrientInput.value);
    updateNutrientComparison();
  });
}
nutrientInput.value = "45";
nutrientAmounts.set(nutrientSelect.value, nutrientInput.value);
