const simulation = document.querySelector("#recipe-comparison");
const mealSimulation = document.querySelector("#meal-simulation");
const drinkSimulation = document.querySelector("#drink-simulation");
const mealRiceGrams = document.querySelector("#meal-rice-grams");
const mealChickenGrams = document.querySelector("#meal-chicken-grams");
const mealOriginalEnergy = document.querySelector("#meal-original-energy");
const mealAdjustedEnergy = document.querySelector("#meal-adjusted-energy");
const mealAdjustedName = document.querySelector("#meal-adjusted-name");
const mealDifference = document.querySelector("#meal-difference");
const mealNutrientRows = [...mealSimulation.querySelectorAll("[data-meal-nutrient]")];
const drinkServings = document.querySelector("#drink-servings");
const drinkDiagrams = document.querySelector("#recipe-diagrams");
const drinkDifference = document.querySelector("#recipe-difference");

// USDA SR28 values per 100 g of cooked edible food. The example rice recipe is 4% chicken fat by weight.
const mealIngredients = {
  plainRice: { energy: 130, protein: 2.69, carbs: 28.17, fat: 0.28 },
  chickenFat: { energy: 900, protein: 0, carbs: 0, fat: 99.8 },
  fried: { energy: 277, protein: 21.61, carbs: 9.08, fat: 16.53 },
  boiled: { energy: 232, protein: 23.26, carbs: 0, fat: 14.74 },
};

// The original and less-sweet recipes use the same 200 g of brewed tea and 100 g of whole milk.
const milkTeaBase = { sugar: 5.05, energy: 63 };
const drinkOptions = {
  original: { name: "ชานมสูตรเดิม", sugar: milkTeaBase.sugar + 24, energy: milkTeaBase.energy + 24 * 4, factor: "milk-tea" },
  lessSweet: { name: "ชานมหวานน้อย", sugar: milkTeaBase.sugar + 12, energy: milkTeaBase.energy + 12 * 4, factor: "milk-tea" },
  water: { name: "น้ำเปล่า", sugar: 0, energy: 0, factor: "ro-water" },
};

function mealNutrition(rice, chicken, riceGrams, chickenGrams) {
  const chickenFatGrams = rice === "oily" ? riceGrams * 0.04 : 0;
  const whiteRiceGrams = riceGrams - chickenFatGrams;
  return Object.fromEntries(Object.entries(mealIngredients.plainRice).map(([nutrient, per100g]) => {
    const total = (whiteRiceGrams / 100) * per100g
      + (chickenFatGrams / 100) * mealIngredients.chickenFat[nutrient]
      + (chickenGrams / 100) * mealIngredients[chicken][nutrient];
    return [nutrient, total];
  }));
}

function updateMealSimulation() {
  const rice = mealSimulation.querySelector('[name="meal-rice"]:checked').value;
  const chicken = mealSimulation.querySelector('[name="meal-chicken"]:checked').value;
  const riceName = rice === "oily" ? "ข้าวมัน" : "ข้าวสวย";
  const chickenName = chicken === "fried" ? "ไก่ทอด" : "ไก่ต้ม";
  mealAdjustedName.textContent = rice === "oily" ? riceName + chickenName : riceName + "กับ" + chickenName;
  const riceGrams = mealRiceGrams.valueAsNumber;
  const chickenGrams = mealChickenGrams.valueAsNumber;
  const original = mealNutrition("oily", "fried", riceGrams, chickenGrams);
  const adjusted = mealNutrition(rice, chicken, riceGrams, chickenGrams);
  const valid = mealRiceGrams.validity.valid && mealChickenGrams.validity.valid
    && Number.isFinite(original.energy) && Number.isFinite(adjusted.energy);
  const originalEnergy = Math.round(original.energy);
  const adjustedEnergy = Math.round(adjusted.energy);
  mealOriginalEnergy.textContent = valid ? "≈ " + impactNumber.format(originalEnergy) : "—";
  mealAdjustedEnergy.textContent = valid ? "≈ " + impactNumber.format(adjustedEnergy) : "—";

  const change = adjustedEnergy - originalEnergy;
  mealDifference.textContent = !valid ? "กรอกน้ำหนักข้าวและไก่เพื่อเปรียบเทียบ"
    : change === 0 ? "พลังงานเท่ากันโดยประมาณ"
    : "จานที่ปรับให้พลังงาน" + (change < 0 ? "น้อยลง" : "มากขึ้น") + "ประมาณ " + impactNumber.format(Math.abs(change)) + " kcal";

  for (const row of mealNutrientRows) {
    const nutrient = row.dataset.mealNutrient;
    const baseline = Math.round(original[nutrient] * 10);
    const result = Math.round(adjusted[nutrient] * 10);
    const delta = result - baseline;
    const values = [baseline, result, delta].map(value => valid ? impactNumber.format(value / 10) + " กรัม" : "—");
    if (valid && delta > 0) values[2] = "+" + values[2];
    const cells = row.querySelectorAll("td");
    values.forEach((value, index) => { cells[index].textContent = value; });
  }
}

function drinkCard(adjusted = false) {
  const card = document.querySelector("#recipe-card-template").content.firstElementChild.cloneNode(true);
  card.toggleAttribute("data-selected", adjusted);
  drinkDiagrams.append(card);
  drawAnatomy(anatomyContext(card.querySelector(".anatomy-base")));
  const context = anatomyContext(card.querySelector(".anatomy-overlay"));
  const labels = card.querySelector(".issue-labels");
  issueResize.observe(labels);
  return { card, context, labels };
}

function renderDrinkDiagram(view, drink, digestion) {
  const factor = issueCases[drink.factor];
  const markers = namedIssueMarkers(factor);
  const routes = drink.factor === "milk-tea" ? factor.routes : factor.routes.map((route, index) => ({
    ...route,
    text: index === 0 ? "น้ำเปล่า" : route.text,
  }));
  view.card.querySelector("h4").textContent = drink.name;
  view.context.canvas.setAttribute("aria-label", "เส้นทางของ" + drink.name + " ผ่านปากและลำไส้เล็กไปยังกระแสเลือด");
  renderIssueDiagram(view.context, view.labels, markers, routes, factor.color, digestion);
}

function renderDrinkSimulation() {
  const original = drinkOptions.original;
  const originalView = drinkCard();
  const adjustedView = drinkCard(true);
  const digestion = document.querySelector("#recipe-digestion");
  renderIssueSteps(digestion, [
    { name: "ปาก", detail: "เครื่องดื่มที่กลืนลงไปผ่านหลอดอาหารและกระเพาะ ก่อนถึงลำไส้เล็ก" },
    { name: "ลำไส้เล็ก", detail: "ลำไส้เล็กดูดซึมน้ำ สำหรับชานม น้ำตาลบางชนิดจะถูกย่อยให้เล็กลงก่อนดูดซึม" },
    { name: "กระแสเลือด", detail: "เลือดพาน้ำและน้ำตาลที่ดูดซึมแล้วไปยังส่วนต่าง ๆ ของร่างกาย" },
  ]);
  renderDrinkDiagram(originalView, original, digestion);

  const selectedDrink = () => drinkOptions[drinkSimulation.querySelector('[name="drink-replacement"]:checked').value];
  const updateTotals = () => {
    const servings = drinkServings.valueAsNumber;
    const valid = drinkServings.validity.valid && Number.isFinite(servings * original.energy);
    const adjusted = selectedDrink();
    const originalSugar = Math.round(servings * original.sugar);
    const adjustedSugar = Math.round(servings * adjusted.sugar);

    for (const [view, drink, sugar] of [[originalView, original, originalSugar], [adjustedView, adjusted, adjustedSugar]]) {
      const sugarValue = drink.sugar === 0 ? "0" : "≈ " + impactNumber.format(sugar);
      const energyValue = drink.energy === 0 ? "0" : "≈ " + impactNumber.format(servings * drink.energy);
      view.card.querySelector(".recipe-sugar strong").textContent = valid ? sugarValue : "—";
      view.card.querySelector(".recipe-energy strong").textContent = valid ? energyValue : "—";
      view.card.style.setProperty("--recipe-sugar-ratio", (valid ? 100 * drink.sugar / original.sugar : 0) + "%");
    }

    drinkDifference.textContent = valid
      ? "เปลี่ยน " + impactNumber.format(servings) + " แก้ว ลดน้ำตาลประมาณ " + impactNumber.format(originalSugar - adjustedSugar)
        + " กรัม และลดพลังงานประมาณ " + impactNumber.format(servings * (original.energy - adjusted.energy)) + " kcal"
      : "กรอกจำนวนแก้วเป็นจำนวนเต็มตั้งแต่ 1 แก้ว";
  };

  renderDrinkDiagram(adjustedView, selectedDrink(), digestion);
  updateTotals();
  drinkServings.addEventListener("input", updateTotals);
  drinkSimulation.querySelector(".simulation-options").addEventListener("change", () => {
    renderDrinkDiagram(adjustedView, selectedDrink(), digestion);
    updateTotals();
  });
}

function showSimulation(topic) {
  simulation.hidden = !topic;
  mealSimulation.hidden = topic !== "try-food";
  drinkSimulation.hidden = topic !== "try-drinks";
  if (topic === "try-drinks" && !drinkDiagrams.childElementCount) renderDrinkSimulation();
}

mealSimulation.addEventListener("input", updateMealSimulation);
updateMealSimulation();
