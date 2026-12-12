const [, glucoseToMuscle] = energyLesson.stages[0].routes;
const [,, dietaryFatToStorage] = energyLesson.stages[1].routes;
const [, storedFatToMuscle] = energyLesson.stages[2].routes;

const usingMealEnergy = {
  organ: "muscle",
  short: "ใช้พลังงานจากอาหาร",
  title: "หลังอาหาร กล้ามเนื้อใช้กลูโคสจากเลือด",
  description: "หลังดูดซึมอาหาร กลูโคสในเลือดไปถึงกล้ามเนื้อและเซลล์อื่น ๆ ร่างกายใช้พลังงานทั้งตอนพักและตอนเคลื่อนไหว",
  illustration: "muscle",
  routes: [{ ...glucoseToMuscle, solid: true }],
};

const storingMealFat = {
  organ: "adipose",
  short: "เก็บพลังงานหลังมื้อ",
  title: "หลังอาหาร เนื้อเยื่อไขมันเก็บไขมันบางส่วน",
  description: "ไขมันจากอาหารเข้าสู่เลือดหลังผ่านน้ำเหลือง ไขมันบางส่วนถูกเก็บไว้ในเนื้อเยื่อไขมันเพื่อใช้ภายหลัง",
  routes: [{ ...dietaryFatToStorage, solid: true }],
};

const usingStoredFat = {
  organ: "adipose",
  short: "ใช้พลังงานสะสม",
  title: "ระหว่างมื้อ ร่างกายดึงพลังงานสะสมมาใช้",
  description: "เนื้อเยื่อไขมันปล่อยกรดไขมันเข้าสู่เลือด กล้ามเนื้อและอวัยวะอื่นนำกรดไขมันไปใช้เป็นพลังงานได้",
  relay: {
    source: "adipose", signal: "ปล่อยกรดไขมันเข้าสู่เลือด",
    sourceLabel: "แหล่งพลังงาน", receiverLabel: "นำไปใช้",
    responses: [["muscle", "ใช้กรดไขมันเป็นพลังงาน"]],
  },
  routes: [storedFatToMuscle],
};

function weightPathway(title, balance, parts) {
  return {
    title,
    introTitle: title,
    intro: balance.label,
    playLabel: "ดูภาพซ้ำ",
    balance,
    chapters: [],
    stages: [{ system: "energy", parts }],
  };
}

const weightLessons = {
  "weight-loss": weightPathway("เมื่อน้ำหนักลด", {
    intake: 65, expenditure: 92,
    label: "พลังงานที่ได้รับน้อยกว่าที่ใช้",
  }, [
    usingMealEnergy,
    usingStoredFat,
    {
      organ: "adipose", short: "แนวโน้มระยะยาว",
      title: "เมื่อใช้พลังงานมากกว่าที่ได้รับต่อเนื่อง",
      description: "ร่างกายใช้พลังงานสะสมมาชดเชยส่วนที่ขาด ไขมันสะสมจึงมีแนวโน้มลดลง และน้ำหนักมีแนวโน้มลดลงเมื่อเวลาผ่านไป",
    },
  ]),
  "weight-gain": weightPathway("เมื่อน้ำหนักเพิ่ม", {
    intake: 92, expenditure: 65,
    label: "พลังงานที่ได้รับมากกว่าที่ใช้",
  }, [
    usingMealEnergy,
    storingMealFat,
    {
      organ: "adipose", short: "แนวโน้มระยะยาว",
      title: "เมื่อได้รับพลังงานมากกว่าที่ใช้ต่อเนื่อง",
      description: "ร่างกายเก็บพลังงานส่วนเกินไว้ ไขมันสะสมและน้ำหนักจึงมีแนวโน้มเพิ่มขึ้นเมื่อเวลาผ่านไป",
    },
  ]),
  "weight-maintain": weightPathway("เมื่อน้ำหนักคงที่", {
    intake: 78, expenditure: 78,
    label: "พลังงานที่ได้รับและที่ใช้ใกล้เคียงกัน",
  }, [
    storingMealFat,
    usingStoredFat,
    {
      organ: "adipose", short: "แนวโน้มระยะยาว",
      title: "เก็บและใช้พลังงานสลับกันได้",
      description: "เมื่อพลังงานที่ได้รับและที่ใช้ใกล้เคียงกันในระยะยาว น้ำหนักมักค่อนข้างคงที่ แม้น้ำหนักแต่ละวันอาจขึ้นลงตามปริมาณน้ำในร่างกาย",
    },
  ]),
};
