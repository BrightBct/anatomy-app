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
const nutritionNext = document.querySelector("#nutrition-next");
const calorieInput = document.querySelector("#impact-calories");
const calorieResult = document.querySelector("#calorie-result");
const calorieExample = document.querySelector("#calorie-example");
const calorieDifference = document.querySelector("#calories-difference");
const calorieDifferenceValue = calorieDifference.querySelector("b");
const impactNumber = new Intl.NumberFormat("th-TH", { maximumFractionDigits: 1 });

const calorieChart = document.querySelector("#energy-comparison");
const calorieBars = [...calorieChart.querySelectorAll("i")];
const calorieValues = [document.querySelector("#calories-value"), document.querySelector("#expenditure-value")];
const calorieStatus = document.querySelector("#calories-status");
const calorieExplanation = document.querySelector("#calories-explanation");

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
  calorieDifference.hidden = !Number.isFinite(difference);
  calorieExample.hidden = calorieDifference.hidden;
  calorieResult.dataset.balance = difference < 0 ? "below" : difference > 0 ? "above" : "equal";
  if (!calorieDifference.hidden) {
    const sign = difference < 0 ? "−" : difference > 0 ? "+" : "";
    calorieDifferenceValue.textContent = sign + impactNumber.format(Math.abs(difference));
    calorieExample.href = difference < 0 ? "#weight-loss" : difference > 0 ? "#weight-gain" : "#weight-maintain";
  }

  const amounts = [intake, expenditure];
  const knownAmounts = amounts.filter(Number.isFinite);
  const scale = Math.max(...knownAmounts) || 1;
  calorieChart.hidden = knownAmounts.length === 0;
  amounts.forEach((value, index) => {
    const available = Number.isFinite(value);
    calorieValues[index].textContent = available ? impactNumber.format(value) + " kcal/วัน" : "—";
    calorieBars[index].parentElement.hidden = !available;
    if (available) calorieBars[index].style.setProperty("--bar-width", (value / scale * 100) + "%");
  });
  calorieStatus.textContent = heading;
  calorieExplanation.textContent = description;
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

function showFoodOverview(topic) {
  const energy = topic === "food-energy";
  impactOverview.hidden = !topic;
  if (!topic) return;
  impactOverview.dataset.topic = topic;
  energyIntro.hidden = energyCalculator.hidden = nutritionNext.hidden = !energy;
  nutritionIntro.hidden = nutritionTargets.hidden = energy;
  for (const field of energyFields) field.hidden = !energy;
  if (energy) updateEnergyComparison();
  else updateNutrientTargets();
}

impactProfile.addEventListener("submit", (event) => event.preventDefault());
impactCompositionKind.addEventListener("input", () => {
  const input = bodyCompositionInputs[impactCompositionKind.value];
  impactCompositionLabel.textContent = input.label;
  impactCompositionValue.placeholder = input.example;
  impactCompositionValue.value = "";
});
impactProfile.addEventListener("input", () => {
  if (energyCalculator.hidden) updateNutrientTargets();
  else updateEnergyComparison();
});
calorieInput.addEventListener("input", updateEnergyComparison);
