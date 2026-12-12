// U.S./Canadian Dietary Reference Intakes for adults, from the Health Canada tables.
// The values are average daily intakes for healthy adults outside pregnancy and lactation.
const dailyNutrientGroups = [
  {
    title: "สารอาหารหลัก ใยอาหาร และน้ำ",
    nutrients: [
      { name: "โปรตีน", unit: "กรัม", type: "RDA", amount: ({ weight }) => weight * 0.8 },
      { name: "คาร์โบไฮเดรตที่ย่อยได้", unit: "กรัม", type: "RDA", amount: 130 },
      { name: "ไขมันรวม", unit: "% ของพลังงาน", type: "AMDR", amount: "20–35" },
      { name: "ใยอาหาร", unit: "กรัม", type: "AI", amount: ({ age, sex }) => sex === "male" ? (age < 51 ? 38 : 30) : (age < 51 ? 25 : 21) },
      { name: "โอเมกา-6 (กรดไลโนเลอิก)", unit: "กรัม", type: "AI", amount: ({ age, sex }) => sex === "male" ? (age < 51 ? 17 : 14) : (age < 51 ? 12 : 11) },
      { name: "โอเมกา-3 (กรดแอลฟาไลโนเลนิก)", unit: "กรัม", type: "AI", amount: ({ sex }) => sex === "male" ? 1.6 : 1.1 },
      { name: "น้ำรวมจากอาหารและเครื่องดื่ม", unit: "ลิตร", type: "AI", amount: ({ sex }) => sex === "male" ? 3.7 : 2.7 },
    ],
  },
  {
    title: "วิตามินและโคลีน",
    nutrients: [
      { name: "วิตามินเอ", unit: "ไมโครกรัม RAE", type: "RDA", amount: ({ sex }) => sex === "male" ? 900 : 700 },
      { name: "วิตามินซี", unit: "มก.", type: "RDA", amount: ({ sex }) => sex === "male" ? 90 : 75 },
      { name: "วิตามินดี", unit: "ไมโครกรัม", type: "RDA", amount: ({ age }) => age < 71 ? 15 : 20 },
      { name: "วิตามินอี", unit: "มก.", type: "RDA", amount: 15 },
      { name: "วิตามินเค", unit: "ไมโครกรัม", type: "AI", amount: ({ sex }) => sex === "male" ? 120 : 90 },
      { name: "วิตามินบี 1", unit: "มก.", type: "RDA", amount: ({ sex }) => sex === "male" ? 1.2 : 1.1 },
      { name: "วิตามินบี 2", unit: "มก.", type: "RDA", amount: ({ sex }) => sex === "male" ? 1.3 : 1.1 },
      { name: "วิตามินบี 3 (ไนอะซิน)", unit: "มก. NE", type: "RDA", amount: ({ sex }) => sex === "male" ? 16 : 14 },
      { name: "วิตามินบี 5", unit: "มก.", type: "AI", amount: 5 },
      { name: "วิตามินบี 6", unit: "มก.", type: "RDA", amount: ({ age, sex }) => age < 51 ? 1.3 : (sex === "male" ? 1.7 : 1.5) },
      { name: "วิตามินบี 7 (ไบโอติน)", unit: "ไมโครกรัม", type: "AI", amount: 30 },
      { name: "วิตามินบี 9 (โฟเลต)", unit: "ไมโครกรัม DFE", type: "RDA", amount: 400 },
      { name: "วิตามินบี 12", unit: "ไมโครกรัม", type: "RDA", amount: 2.4 },
      { name: "โคลีน", unit: "มก.", type: "AI", amount: ({ sex }) => sex === "male" ? 550 : 425 },
    ],
  },
  {
    title: "แร่ธาตุ",
    nutrients: [
      { name: "แคลเซียม", unit: "มก.", type: "RDA", amount: ({ age, sex }) => age >= 71 || (age >= 51 && sex === "female") ? 1200 : 1000 },
      { name: "ธาตุเหล็ก", unit: "มก.", type: "RDA", amount: ({ age, sex }) => sex === "female" && age < 51 ? 18 : 8 },
      { name: "แมกนีเซียม", unit: "มก.", type: "RDA", amount: ({ age, sex }) => sex === "male" ? (age < 31 ? 400 : 420) : (age < 31 ? 310 : 320) },
      { name: "ฟอสฟอรัส", unit: "มก.", type: "RDA", amount: 700 },
      { name: "โพแทสเซียม", unit: "มก.", type: "AI", amount: ({ sex }) => sex === "male" ? 3400 : 2600 },
      { name: "โซเดียม", unit: "มก.", type: "AI", amount: 1500 },
      { name: "คลอไรด์", unit: "มก.", type: "AI", amount: ({ age }) => age < 51 ? 2300 : (age < 71 ? 2000 : 1800) },
      { name: "สังกะสี", unit: "มก.", type: "RDA", amount: ({ sex }) => sex === "male" ? 11 : 8 },
      { name: "ไอโอดีน", unit: "ไมโครกรัม", type: "RDA", amount: 150 },
      { name: "ซีลีเนียม", unit: "ไมโครกรัม", type: "RDA", amount: 55 },
      { name: "ทองแดง", unit: "ไมโครกรัม", type: "RDA", amount: 900 },
      { name: "แมงกานีส", unit: "มก.", type: "AI", amount: ({ sex }) => sex === "male" ? 2.3 : 1.8 },
      { name: "โครเมียม", unit: "ไมโครกรัม", type: "AI", amount: ({ age, sex }) => sex === "male" ? (age < 51 ? 35 : 30) : (age < 51 ? 25 : 20) },
      { name: "โมลิบดีนัม", unit: "ไมโครกรัม", type: "RDA", amount: 45 },
      { name: "ฟลูออไรด์", unit: "มก.", type: "AI", amount: ({ sex }) => sex === "male" ? 4 : 3 },
    ],
  },
];

function dailyNutrientAmount(nutrient, profile) {
  if (typeof nutrient.amount !== "function") return nutrient.amount;
  return Math.round(nutrient.amount(profile) * 10) / 10;
}
