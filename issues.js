const swallowedPath = [[200, 127], [200, 169], [201, 236], [213, 264], [247, 277], [239, 300], [219, 315], [170, 336], [187, 354], [213, 358]];

const riskMarkers = {
  lungs: { organ: "lungs", name: "ปอด", point: [164, 229], label: [74, 198] },
  vessels: { organ: "vessels", name: "หลอดเลือด", point: [94, 271], label: [72, 334] },
  heart: { organ: "heart", name: "หัวใจ", point: [227, 236], label: [324, 219] },
  skin: { organ: "skin", name: "ผิวหนัง", point: [317, 336], label: [297, 392] },
  eyes: { organ: "eyes", name: "ดวงตา", detailName: "เลนส์ตา", point: [232, 98], label: [316, 74] },
  teeth: { organ: "teeth", name: "ฟัน", detailName: "เคลือบฟัน", point: [201, 124], label: [296, 146] },
  adipose: { organ: "adipose", name: "เนื้อเยื่อไขมัน", point: [251, 429], label: [302, 463] },
  liver: { organ: "liver", name: "ตับ", point: [167, 270], label: [78, 240] },
  muscle: { organ: "muscle", name: "กล้ามเนื้อ", point: [311, 297], label: [308, 258] },
  pancreas: { organ: "pancreas", name: "ตับอ่อน", point: [224, 307], label: [203, 346] },
  stomach: { organ: "stomach", name: "กระเพาะอาหาร", point: [255, 273], label: [306, 219] },
  blood: { organ: "vessels", name: "กระแสเลือด", point: [97, 252], label: [76, 298] },
  kidneys: { organ: "kidneys", name: "ไต", point: [265, 317], label: [307, 276] },
  tissue: { organ: "arm-tissue", name: "เนื้อเยื่อ", point: [321, 356], label: [307, 417] },
  intestine: { organ: "small-intestine", name: "ลำไส้เล็ก", point: [210, 356], label: [317, 349] },
  bone: { organ: "bone", name: "กระดูก", point: [240, 429], label: [322, 445] },
  marrow: { organ: "bone-marrow", name: "ไขกระดูก", point: [156, 419], label: [86, 454] },
  ureters: { organ: "ureters", name: "ท่อไต", point: [232, 371], label: [316, 414] },
  legMuscle: { organ: "leg-muscle", name: "กล้ามเนื้อขา", point: [162, 429], label: [267, 449] },
  brain: { organ: "brain", name: "สมอง", point: [200, 64], label: [302, 63] },
};

const calciumAdequate = {
  title: "เมื่อได้รับแร่ธาตุเพียงพอ",
  choice: "ได้รับแร่ธาตุเพียงพอ",
  parts: ["intestine", "bone"],
  arrows: [
    { points: [[210, 363], [211, 387], [227, 408], [237, 420]], text: "แคลเซียมจากอาหาร", label: [176, 394] },
  ],
  steps: [
    ["ลำไส้เล็ก", "อาหารเป็นแหล่งหลักของแคลเซียมและแมกนีเซียม ลำไส้ดูดซึมแร่ธาตุเหล่านี้จากสิ่งที่กินและดื่ม"],
    ["กระดูก", "เมื่อได้แคลเซียมเพียงพอ ร่างกายมีแคลเซียมสำหรับสร้างและรักษามวลกระดูก แม้เลือกดื่มน้ำที่มีแร่ธาตุน้อย"],
  ],
};

const kidneyToUreter = [[259, 322], [249, 337], [241, 351], [235, 363]];
const bloodToLegMuscle = [[97, 260], [115, 315], [142, 374], [159, 419]];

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
        parts: ["lungs", "vessels", "heart"],
        comparison: {
          title: "การส่งออกซิเจนตามปกติ",
          arrows: [
            { points: [[169, 227], [187, 220], [218, 233]], text: "เลือดรับออกซิเจน", label: [181, 191] },
            { points: [[223, 243], [192, 268], [149, 279], [102, 274]], text: "หัวใจสูบฉีดเลือด", label: [182, 298] },
          ],
          steps: [
            ["ปอด", "ออกซิเจนจากอากาศผ่านถุงลมเข้าสู่เลือด"],
            ["หัวใจ", "หัวใจรับเลือดจากปอดและสูบฉีดไปทั่วร่างกาย"],
            ["หลอดเลือด", "เลือดนำออกซิเจนไปให้เนื้อเยื่อต่าง ๆ ใช้"],
          ],
        },
        arrows: [
          { points: [[159, 235], [136, 247], [103, 267]], text: "ผลจากการอักเสบ", label: [105, 237] },
          { points: [[97, 277], [129, 294], [169, 294], [204, 269], [223, 244]], text: "เลือดไปเลี้ยงลดลง", label: [183, 292] },
        ],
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
    routes: [{ points: [[56, 77], [100, 83], [153, 97], [199, 110], [194, 149], [189, 183], [173, 226]], text: "ฝุ่น PM2.5" }],
  },
  sun: {
    color: "#9b4609", tint: "#fff0df",
    title: "รังสี UV สัมผัสผิวหนัง",
    summary: "แสงแดดมีรังสี UV ซึ่งอาจทำให้ผิวไหม้ ลองเปิดครีมกันแดดเพื่อเทียบภาพ",
    protectedSummary: "เส้นขอบสีเขียวแสดงผิวบริเวณที่ทาครีมกันแดด ลูกศรสีส้มที่จางลงแสดงว่ารังสี UV ถึงผิวน้อยลง",
    risk: {
      condition: "เมื่อผิวหรือดวงตาได้รับรังสี UV มากซ้ำ ๆ เป็นเวลานาน",
      paths: [
        {
          title: "ผลต่อผิว",
          parts: ["skin"],
          comparison: {
            title: "ผิวหนังทำหน้าที่เป็นเกราะป้องกัน",
            steps: [["ผิวหนัง", "ผิวชั้นนอกช่วยลดการสูญเสียน้ำและกั้นสิ่งระคายเคืองจากภายนอก"]],
          },
          steps: [
            ["เซลล์ผิวหนัง", "รังสี UV ทำลายเซลล์ผิว เมื่อความเสียหายสะสม ผิวอาจแก่เร็วและเสี่ยงมะเร็งผิวหนังมากขึ้น"],
          ],
        },
        {
          title: "ผลต่อการมองเห็น",
          parts: ["eyes"],
          comparison: {
            title: "เมื่อเลนส์ตาใส",
            steps: [["เลนส์ตา", "เลนส์ใสยอมให้แสงผ่านและช่วยรวมแสงให้ภาพตกบนจอประสาทตา"]],
          },
          steps: [
            ["เลนส์ตา", "การได้รับ UV สะสมเพิ่มความเสี่ยงที่เลนส์ตาจะขุ่น หรือที่เรียกว่าต้อกระจก"],
            ["การมองเห็น", "เมื่อเลนส์ขุ่น แสงผ่านได้ไม่ดี ภาพจึงอาจดูมัวลง"],
          ],
        },
      ],
      sources: [["WHO · รังสี UV กับผิวหนังและดวงตา", "https://www.who.int/news-room/fact-sheets/detail/ultraviolet-radiation"]],
    },
    markers: [
      { organ: "skin", point: [319, 340], label: [309, 396], detail: "บริเวณแขนเป็นตัวอย่างจุดที่แสงแดดสัมผัสผิว" },
    ],
    routes: [
      { points: [[326, 148], [303, 293]] },
      { points: [[347, 154], [315, 327]], text: "รังสี UV" },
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
          choice: "พลังงานเกิน",
          parts: ["adipose", "liver"],
          comparison: {
            title: "เมื่อพลังงานที่ได้รับใกล้เคียงกับที่ใช้",
            steps: [
              ["เนื้อเยื่อไขมัน", "เนื้อเยื่อไขมันเก็บและปล่อยพลังงานตามความต้องการของร่างกาย"],
              ["ตับ", "ตับช่วยจัดการสารอาหารและปรับพลังงานที่ส่งออกไปตามช่วงเวลาที่กินหรืออดอาหาร"],
            ],
          },
          arrows: [
            { points: [[245, 423], [210, 400], [175, 355], [168, 279]], text: "เสี่ยงไขมันพอกตับ", label: [176, 355] },
          ],
          steps: [
            ["เนื้อเยื่อไขมัน", "ในงานทดลอง ผู้ที่กินอาหารแปรรูปสูงกินพลังงานมากขึ้นและน้ำหนักเพิ่มขึ้น เมื่อได้พลังงานเกินต่อเนื่อง ร่างกายสามารถสะสมส่วนเกินเป็นไขมัน"],
            ["ตับ", "เมื่อมีไขมันส่วนเกินมากขึ้น ความเสี่ยงที่ไขมันจะสะสมในตับก็เพิ่มขึ้น"],
          ],
        },
        {
          title: "ถ้าได้โซเดียมสูงเป็นประจำ",
          choice: "โซเดียมสูง",
          parts: ["vessels", "heart"],
          comparison: {
            title: "เมื่อความดันเลือดอยู่ในช่วงปกติ",
            steps: [
              ["หัวใจ", "หัวใจสูบฉีดเลือดเพื่อไปเลี้ยงส่วนต่าง ๆ"],
              ["หลอดเลือด", "หลอดเลือดปรับการหดและคลายตัวเพื่อช่วยควบคุมความดันเลือด"],
            ],
          },
          arrows: [
            { points: [[102, 268], [139, 254], [178, 252], [219, 239]], text: "ความดันสูง", label: [156, 253] },
          ],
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
    routes: [{ points: swallowedPath, text: "อาหาร" }],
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
          choice: "น้ำตาลกับฟัน",
          parts: ["teeth"],
          comparison: {
            title: "เมื่อเคลือบฟันแข็งแรง",
            steps: [["เคลือบฟัน", "ผิวแข็งชั้นนอกช่วยปกป้องเนื้อฟันและเนื้อเยื่อด้านในขณะกัดและเคี้ยว"]],
          },
          steps: [
            ["เคลือบฟัน", "แบคทีเรียในคราบฟันใช้น้ำตาลแล้วสร้างกรด กรดทำลายผิวฟันและเพิ่มความเสี่ยงฟันผุ"],
            ["เส้นประสาทในฟัน", "ถ้าฟันผุลึกถึงเนื้อเยื่อด้านใน อาจปวดฟันและเคี้ยวลำบาก"],
          ],
        },
        {
          title: "ถ้าดื่มจนได้พลังงานเกินและไขมันสะสมมากขึ้น",
          choice: "พลังงานเกินและภาวะดื้อต่ออินซูลิน",
          parts: ["adipose", "liver", "muscle", "pancreas"],
          comparison: {
            title: "เมื่อตับและกล้ามเนื้อตอบสนองต่ออินซูลินได้ดี",
            parts: ["pancreas", "liver", "muscle"],
            arrows: [
              { points: [[219, 301], [205, 280], [175, 271]], text: "อินซูลิน", label: [210, 249], dashed: true },
              { points: [[232, 307], [266, 313], [304, 301]], text: "อินซูลิน", label: [278, 329], dashed: true },
            ],
            steps: [
              ["ตับอ่อน", "เมื่อระดับน้ำตาลในเลือดสูงขึ้นหลังอาหาร ตับอ่อนหลั่งอินซูลิน"],
              ["ตับและกล้ามเนื้อ", "อินซูลินช่วยให้กล้ามเนื้อรับกลูโคสไปใช้ และช่วยให้ทั้งตับและกล้ามเนื้อเก็บกลูโคสไว้ใช้ภายหลัง"],
            ],
          },
          arrows: [
            { points: [[243, 426], [191, 410], [147, 385], [166, 279]], text: "ดื้อต่ออินซูลิน", label: [125, 389] },
            { points: [[258, 424], [286, 390], [306, 353], [311, 305]], text: "ดื้อต่ออินซูลิน", label: [308, 371] },
            { points: [[174, 265], [188, 233], [218, 236], [224, 298]], text: "ต้องใช้อินซูลินเพิ่ม", label: [205, 219] },
            { points: [[303, 299], [274, 319], [233, 309]], text: "ต้องใช้อินซูลินเพิ่ม" },
          ],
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
      { points: swallowedPath, text: "ชานมหวาน" },
      { points: [[213, 358], [160, 345], [120, 331], [93, 315]], text: "กลูโคส", dashed: true },
    ],
  },
  "low-nutrition": {
    color: "#90392f", tint: "#fbe9e4",
    title: "เมื่อร่างกายได้รับสารอาหารไม่พอ",
    summary: "การกินน้อยอาจทำให้ได้พลังงานและโปรตีนไม่พอ แม้กินพออิ่ม ก็ยังอาจได้สารอาหารบางชนิดไม่พอ เช่น ธาตุเหล็ก",
    markers: [
      { organ: "mouth", point: [200, 127], label: [104, 117], detail: "ปริมาณและชนิดของอาหารมีผลต่อสารอาหารที่ร่างกายจะได้รับ" },
      { organ: "small-intestine", point: [213, 358], label: [76, 381], detail: "ลำไส้เล็กดูดซึมสารอาหารจากสิ่งที่กินเข้าไป ถ้าอาหารมีสารอาหารบางชนิดน้อย ร่างกายก็อาจได้รับสารอาหารชนิดนั้นไม่พอ" },
    ],
    routes: [{ points: swallowedPath, text: "อาหาร" }],
    risk: {
      condition: "เมื่อได้รับสารอาหารต่ำกว่าที่ร่างกายต้องการต่อเนื่อง ผลขึ้นอยู่กับชนิดของสารอาหารที่ได้รับไม่พอ",
      paths: [
        {
          title: "เมื่อได้พลังงานและโปรตีนไม่พอ",
          choice: "พลังงานและโปรตีนไม่พอ",
          parts: ["intestine", "muscle"],
          comparison: {
            title: "เมื่อได้รับพลังงานและโปรตีนเพียงพอ",
            arrows: [{ points: [[216, 351], [246, 329], [278, 318], [303, 302]], text: "สารอาหารเพียงพอ", label: [223, 310] }],
            steps: [
              ["ลำไส้เล็ก", "ดูดซึมสารอาหาร เช่น กรดอะมิโนจากโปรตีนและกลูโคสจากคาร์โบไฮเดรต"],
              ["กล้ามเนื้อ", "ใช้พลังงานเพื่อหดตัว และใช้กรดอะมิโนในการสร้างและซ่อมแซมโปรตีนในกล้ามเนื้อ"],
            ],
          },
          arrows: [
            { points: [[216, 351], [246, 329], [278, 318], [303, 302]], text: "พลังงานและโปรตีนไม่พอ", label: [223, 310] },
          ],
          steps: [
            ["ลำไส้เล็ก", "สารอาหารที่ดูดซึมจากอาหารให้พลังงานและวัตถุดิบสำหรับซ่อมแซมร่างกาย"],
            ["กล้ามเนื้อ", "เมื่อได้พลังงานและโปรตีนน้อยเกินไปต่อเนื่อง มวลกล้ามเนื้อและแรงอาจลดลง ทำให้เดินหรือทำกิจกรรมได้ลำบากขึ้น"],
          ],
        },
        {
          title: "เมื่อได้ธาตุเหล็กไม่พอจนเกิดภาวะขาดธาตุเหล็ก",
          choice: "ธาตุเหล็กไม่พอ",
          parts: ["intestine", "marrow", "blood"],
          comparison: {
            title: "เมื่อได้รับธาตุเหล็กเพียงพอ",
            arrows: [
              { points: [[206, 362], [187, 389], [163, 414]], text: "ธาตุเหล็ก", label: [225, 399] },
              { points: [[150, 412], [120, 386], [101, 334], [98, 263]], text: "เม็ดเลือดแดง", label: [109, 358] },
            ],
            steps: [
              ["ลำไส้เล็ก", "ดูดซึมธาตุเหล็กจากอาหารและส่งต่อทางเลือด"],
              ["ไขกระดูก", "ใช้ธาตุเหล็กสร้างฮีโมโกลบินในเม็ดเลือดแดง"],
              ["เลือด", "ฮีโมโกลบินพาออกซิเจนจากปอดไปเลี้ยงเนื้อเยื่อ"],
            ],
          },
          arrows: [
            { points: [[206, 362], [187, 389], [163, 414]], text: "ธาตุเหล็กที่ได้รับลดลง", label: [225, 399] },
            { points: [[150, 412], [120, 386], [101, 334], [98, 263]], text: "ฮีโมโกลบินลดลง", label: [109, 358] },
          ],
          steps: [
            ["ลำไส้เล็ก", "ลำไส้ดูดซึมธาตุเหล็กจากอาหาร ถ้าได้รับธาตุเหล็กไม่พอนาน ๆ ธาตุเหล็กที่สะสมไว้อาจลดลง"],
            ["ไขกระดูก", "ไขกระดูกใช้ธาตุเหล็กเพื่อสร้างฮีโมโกลบินในเม็ดเลือดแดง ซึ่งช่วยขนออกซิเจน"],
            ["เลือด", "เมื่อฮีโมโกลบินลดลงมาก อาจเกิดโลหิตจางจากการขาดธาตุเหล็ก เลือดขนออกซิเจนได้น้อยลง จึงอาจเหนื่อยง่าย"],
          ],
        },
      ],
      sources: [
        ["MSD Manual · การขาดพลังงานและโปรตีน", "https://www.msdmanuals.com/professional/nutritional-disorders/undernutrition/protein-energy-undernutrition-peu"],
        ["MedlinePlus · โลหิตจางจากการขาดธาตุเหล็ก", "https://medlineplus.gov/ency/article/000584.htm"],
      ],
    },
  },
  "ro-water": {
    color: "#116275", tint: "#def2f5",
    title: "น้ำกรอง RO ให้น้ำแก่ร่างกายและมีแร่ธาตุลดลงได้",
    summary: "ระบบ RO ใช้เยื่อกรองเพื่อลดสารที่ละลายในน้ำ รวมถึงแคลเซียมและแมกนีเซียม ปริมาณที่เหลือขึ้นอยู่กับน้ำก่อนกรอง ระบบกรอง และการเติมแร่ธาตุกลับ",
    markers: [
      { organ: "mouth", point: [200, 127], label: [104, 117], detail: "น้ำที่ผ่านระบบ RO ดื่มได้เมื่อคุณภาพน้ำได้มาตรฐานน้ำดื่ม" },
      { organ: "small-intestine", point: [213, 358], label: [304, 395], detail: "ลำไส้เล็กดูดซึมน้ำเข้าสู่เลือด น้ำ RO จึงช่วยเติมน้ำแก่ร่างกายได้" },
      { name: "กระแสเลือด", point: [93, 315], label: [75, 273], detail: "เลือดพาน้ำไปทั่วร่างกาย ส่วนแคลเซียมและแมกนีเซียมที่ได้รับขึ้นอยู่กับอาหารและเครื่องดื่มทั้งหมด" },
    ],
    routes: [
      { points: swallowedPath, text: "น้ำ RO" },
      { points: [[213, 358], [160, 345], [120, 331], [93, 315]], text: "น้ำ", dashed: true },
    ],
    risk: {
      condition: "ดื่มน้ำ RO ที่ได้มาตรฐานเป็นประจำได้ ประเด็นเรื่องแร่ธาตุขึ้นอยู่กับปริมาณรวมจากอาหารและเครื่องดื่ม โดยเฉพาะถ้าอาหารให้แคลเซียมหรือแมกนีเซียมน้อยอยู่แล้ว",
      paths: [
        calciumAdequate,
        {
          title: "เมื่อได้รับแคลเซียมรวมไม่พอเป็นเวลานาน",
          choice: "ได้รับแคลเซียมรวมไม่พอ",
          parts: ["intestine", "bone"],
          comparison: calciumAdequate,
          arrows: [
            { points: [[210, 363], [211, 387], [227, 408], [237, 420]], text: "แคลเซียมที่ได้รับน้อย", label: [176, 394] },
          ],
          steps: [
            ["ลำไส้เล็ก", "ถ้าอาหารมีแคลเซียมน้อยอยู่แล้ว การเปลี่ยนจากน้ำที่เคยให้แคลเซียมมาเป็นน้ำที่มีแคลเซียมน้อยอาจทำให้ได้รับแคลเซียมรวมน้อยลงอีก"],
            ["กระดูก", "ถ้าได้รับแคลเซียมรวมไม่พอเป็นเวลานาน กระดูกอาจสูญเสียความแข็งแรงและหักง่ายขึ้น"],
          ],
        },
      ],
      sources: [
        ["CDC · การกรองน้ำแบบ RO", "https://www.cdc.gov/drinking-water/about/about-home-water-treatment-systems.html"],
        ["WHO · แคลเซียมและแมกนีเซียมในน้ำดื่ม", "https://cdn.who.int/media/docs/default-source/wash-documents/water-safety-and-quality/dwq-guidelines-4/gdwq_4ed_with_third-addenda_chemical-fact-sheets.pdf#page=81"],
        ["NIH · แคลเซียมกับสุขภาพกระดูก", "https://ods.od.nih.gov/factsheets/Calcium-Consumer/"],
      ],
    },
  },
  "low-water": {
    color: "#315b94", tint: "#e6eefb",
    title: "เมื่อดื่มน้ำน้อยกว่าที่ร่างกายต้องการ",
    summary: "ร่างกายสูญเสียน้ำทางปัสสาวะ เหงื่อ และการหายใจ เมื่อได้น้ำน้อย ไตช่วยเก็บน้ำไว้มากขึ้น ปัสสาวะจึงมักมีปริมาณลดลงและเข้มข้นขึ้น",
    markers: [
      { ...riskMarkers.kidneys, detail: "ไตปรับปริมาณน้ำที่เก็บไว้และที่ขับออกทางปัสสาวะ" },
      { ...riskMarkers.ureters, detail: "ท่อไตพาปัสสาวะจากไตไปยังกระเพาะปัสสาวะ" },
    ],
    routes: [{ points: kidneyToUreter, text: "ปัสสาวะ" }],
    risk: {
      condition: "เมื่อดื่มน้ำน้อยจนปัสสาวะเข้มข้นบ่อย ๆ ความเสี่ยงเกิดนิ่วในไตอาจเพิ่มขึ้น",
      paths: [{
        title: "จากปัสสาวะเข้มข้นไปถึงนิ่วในไต",
        parts: ["kidneys", "ureters"],
        crystals: [[257, 307], [265, 302], [267, 312]],
        arrows: [{ points: kidneyToUreter, text: "ถ้านิ่วเลื่อนลงมา", label: [183, 341] }],
        steps: [
          ["ไต", "เมื่อปัสสาวะเข้มข้น แร่ธาตุบางชนิดตกผลึกได้ง่ายขึ้น ถ้าผลึกจับตัวและโตขึ้น อาจกลายเป็นนิ่ว"],
          ["ท่อไต", "ถ้านิ่วเลื่อนจากไตลงมาติดในท่อไต อาจขวางทางปัสสาวะและทำให้ปวดมาก"],
        ],
        comparison: {
          title: "เมื่อได้รับน้ำเพียงพอ",
          arrows: [{ points: kidneyToUreter, text: "ปัสสาวะเจือจาง", label: [183, 341] }],
          steps: [
            ["ไต", "เมื่อได้รับน้ำเพียงพอ ปัสสาวะมักเจือจางขึ้น แร่ธาตุที่อาจก่อตัวเป็นนิ่วจึงมีความเข้มข้นลดลง"],
            ["ท่อไต", "ปัสสาวะไหลจากไตผ่านท่อไตลงสู่กระเพาะปัสสาวะ"],
          ],
        },
      }],
      sources: [
        ["NIDDK · น้ำดื่มและการป้องกันนิ่ว", "https://www.niddk.nih.gov/health-information/urologic-diseases/kidney-stones/treatment"],
        ["NIDDK · การทำงานของทางเดินปัสสาวะ", "https://www.niddk.nih.gov/health-information/urologic-diseases/urinary-tract-how-it-works"],
      ],
    },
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
          choice: "กระเพาะอาหารและเลือด",
          parts: ["stomach", "blood"],
          comparison: {
            title: "เยื่อบุกระเพาะป้องกันผนังกระเพาะ",
            parts: ["stomach"],
            steps: [["กระเพาะอาหาร", "เยื่อบุสร้างชั้นเมือกที่ช่วยปกป้องผนังกระเพาะจากกรดที่ใช้ย่อยอาหาร"]],
          },
          arrows: [
            { points: [[250, 266], [220, 226], [155, 228], [104, 249]], text: "เสียเลือด", label: [171, 228] },
          ],
          steps: [
            ["กระเพาะอาหาร", "ยากลุ่มนี้อาจทำให้เยื่อบุกระเพาะถูกทำลายได้ง่ายขึ้น และเกิดแผลที่มีเลือดออกได้"],
            ["เลือด", "ถ้าเสียเลือดทีละน้อยเป็นเวลานาน อาจเกิดภาวะโลหิตจางและรู้สึกเหนื่อยง่าย"],
          ],
        },
        {
          title: "จากไตไปถึงสมดุลน้ำในร่างกาย",
          choice: "ไตและสมดุลน้ำ",
          parts: ["kidneys", "tissue"],
          comparison: {
            title: "เมื่อไตควบคุมสมดุลน้ำได้ตามปกติ",
            steps: [
              ["ไต", "กรองเลือดและปรับปริมาณน้ำกับของเสียที่ขับออกทางปัสสาวะ"],
              ["เนื้อเยื่อ", "การควบคุมปริมาณน้ำช่วยรักษาสมดุลของน้ำในเลือดและเนื้อเยื่อ"],
            ],
          },
          arrows: [
            { points: [[264, 325], [265, 351], [287, 374], [313, 361]], text: "น้ำส่วนเกินคั่ง", label: [270, 369] },
          ],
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
      { points: swallowedPath, text: "ยา" },
      { points: [[213, 358], [160, 345], [120, 331], [93, 315]], text: "ยาที่ดูดซึมแล้ว", dashed: true },
    ],
  },
  "low-movement": {
    color: "#237267", tint: "#e0f3ed",
    title: "กล้ามเนื้อใช้กลูโคสเพิ่มขึ้นเมื่อขยับตัว",
    summary: "หลังอาหาร กลูโคสจากอาหารถูกดูดซึมเข้าสู่เลือด เมื่อเดินหรือขยับตัว กล้ามเนื้อที่กำลังหดตัวดึงกลูโคสจากเลือดไปใช้เป็นพลังงานได้มากขึ้น",
    markers: [
      { ...riskMarkers.blood, detail: "เลือดลำเลียงกลูโคสจากอาหารไปยังส่วนต่าง ๆ ของร่างกาย" },
      { ...riskMarkers.legMuscle, detail: "เมื่อขยับตัว กล้ามเนื้อที่ใช้งานสามารถรับกลูโคสจากเลือดเพิ่มขึ้น" },
    ],
    routes: [{ points: bloodToLegMuscle, text: "กลูโคส" }],
    risk: {
      condition: "การขยับตัวน้อยเป็นปัจจัยเสี่ยงต่อภาวะก่อนเบาหวาน ลองเทียบการนั่งต่อเนื่องกับการลุกเดินหลังมื้ออาหาร",
      paths: [{
        title: "เมื่อนั่งต่อเนื่องหลังอาหาร",
        parts: ["blood", "legMuscle"],
        arrows: [{ points: bloodToLegMuscle, text: "ใช้กลูโคสน้อยกว่าตอนเดิน", label: [166, 363] }],
        steps: [
          ["กระแสเลือด", "หลังมื้ออาหาร ระดับกลูโคสในเลือดมักเพิ่มขึ้น"],
          ["กล้ามเนื้อขา", "ขณะนั่ง กล้ามเนื้อขาใช้งานน้อยกว่าตอนเดิน ในงานทดลอง ระดับน้ำตาลหลังอาหารมักสูงกว่าเมื่อเทียบกับการลุกเดินเป็นช่วง ๆ"],
        ],
        comparison: {
          title: "เมื่อลุกเดินเบา ๆ หลังอาหาร",
          arrows: [{ points: bloodToLegMuscle, text: "ใช้กลูโคสเพิ่มขึ้น", label: [160, 363] }],
          steps: [
            ["กระแสเลือด", "กลูโคสจากอาหารเดินทางมากับเลือดไปยังกล้ามเนื้อ"],
            ["กล้ามเนื้อขา", "เมื่อกล้ามเนื้อหดตัวขณะเดิน จะดึงกลูโคสจากเลือดไปใช้ได้มากขึ้น ช่วยให้ระดับน้ำตาลหลังอาหารขึ้นน้อยลงได้"],
          ],
        },
      }],
      sources: [
        ["NIDDK · กล้ามเนื้อใช้กลูโคสเมื่อขยับตัว", "https://www.niddk.nih.gov/health-information/professionals/diabetes-discoveries-practice/prescribing-exercise-for-almost-anyone"],
        ["Buffey และคณะ · การลุกเดินกับน้ำตาลหลังอาหาร", "https://pmc.ncbi.nlm.nih.gov/articles/PMC9325803/"],
        ["NIDDK · ปัจจัยเสี่ยงต่อภาวะก่อนเบาหวาน", "https://www.niddk.nih.gov/health-information/diabetes/overview/what-is-diabetes/prediabetes-insulin-resistance"],
      ],
    },
  },
  "low-sleep": {
    color: "#554680", tint: "#eee9fa",
    title: "การนอนช่วยให้สมองและร่างกายทำงานได้ดี",
    summary: "ระหว่างนอน สมองช่วยจัดเก็บสิ่งที่เรียนรู้ และความดันเลือดมักลดลงชั่วคราว การนอนน้อยอาจกระทบสมาธิในวันถัดไป และถ้าเกิดซ้ำอาจกระทบสุขภาพหัวใจและหลอดเลือด",
    markers: [
      { ...riskMarkers.brain, detail: "การนอนช่วยให้สมองเรียนรู้ จดจำ และพร้อมจดจ่อในวันถัดไป" },
      { ...riskMarkers.heart, detail: "ระหว่างการนอนตามปกติ ความดันเลือดมักลดลงจากช่วงที่ตื่น" },
    ],
    routes: [],
    risk: {
      condition: "การนอนไม่พออาจส่งผลตั้งแต่วันถัดไป ส่วนผลต่อความดันเลือดเกี่ยวข้องกับการนอนไม่พอที่เกิดซ้ำ",
      paths: [
        {
          title: "สมาธิและการตอบสนองในวันถัดไป",
          choice: "สมองและสมาธิ",
          parts: ["brain"],
          steps: [["สมอง", "หลังนอนไม่พอ อาจง่วง จดจ่อได้ยาก และตอบสนองช้าลง จึงทำกิจกรรมที่ต้องใช้สมาธิได้ยากขึ้น"]],
          comparison: {
            title: "เมื่อนอนหลับเพียงพอ",
            steps: [["สมอง", "การนอนหลับช่วยให้สมองจัดเก็บสิ่งที่เรียนรู้ และพร้อมจดจ่อกับสิ่งที่ทำในวันถัดไป"]],
          },
        },
        {
          title: "ผลต่อความดันเลือดในระยะยาว",
          choice: "หัวใจและหลอดเลือด",
          parts: ["vessels", "heart"],
          arrows: [{ points: [[102, 268], [139, 254], [178, 252], [219, 239]], text: "ความดันสูงขึ้นได้", label: [167, 253] }],
          steps: [
            ["หลอดเลือด", "การนอนน้อยต่อเนื่องเพิ่มความเสี่ยงความดันเลือดสูง"],
            ["หัวใจ", "ถ้าความดันเลือดสูงต่อเนื่อง หัวใจต้องสูบเลือดต้านแรงดันมากขึ้น"],
          ],
          comparison: {
            title: "หัวใจและหลอดเลือดระหว่างการนอนตามปกติ",
            steps: [
              ["หลอดเลือด", "ความดันเลือดมักลดลงระหว่างนอนเมื่อเทียบกับช่วงที่ตื่น"],
              ["หัวใจ", "อัตราการเต้นของหัวใจมักช้าลงระหว่างช่วงหลับลึก"],
            ],
          },
        },
      ],
      sources: [
        ["NHLBI · การนอนกับสมาธิและสุขภาพ", "https://www.nhlbi.nih.gov/health/sleep-deprivation/health-effects"],
        ["NHLBI · การนอนกับสุขภาพหัวใจ", "https://www.nhlbi.nih.gov/health/heart-healthy-living/sleep"],
      ],
    },
  },
};

const issueCanvas = document.querySelector("#issue-anatomy");
const issueContext = anatomyContext(issueCanvas);
const issueResult = document.querySelector("#issue-result");
const issueLabels = document.querySelector("#issue-labels");
const issueTitle = document.querySelector("#issue-factor-title");
const issueExampleButtons = [...document.querySelectorAll("[data-issue-factor]")];
const issueChangeExample = document.querySelector("#issue-change-example");
const issueOpenRecipes = document.querySelector("#issue-open-recipe-comparison");
const recipeComparison = document.querySelector("#issue-recipe-comparison");
const recipeDiagrams = document.querySelector("#recipe-diagrams");
const issueAfter = document.querySelector("#issue-after");
const issueStageTitle = document.querySelector("#issue-stage-title");
const issueOutcomeSummary = document.querySelector("#issue-outcome-summary");
const issueSummary = document.querySelector("#issue-stage-summary");
const issueSteps = document.querySelector("#issue-factor-steps");
const issueRiskCanvas = document.querySelector("#issue-risk-anatomy");
const issueRiskContext = anatomyContext(issueRiskCanvas);
const issueRiskLabels = document.querySelector("#issue-risk-labels");
const issueRiskChoices = document.querySelector("#issue-risk-choices");
const issueRiskCompare = document.querySelector("#issue-risk-compare");
const issueRiskPath = document.querySelector("#issue-risk-path");
const issueRiskSources = document.querySelector("#issue-risk-sources");
const issueProtection = document.querySelector("#issue-protection");
const issueSunscreen = document.querySelector("#issue-sunscreen");
const sunscreenTone = { color: "#13775b", tint: "#d8f4e9" };
const crystalTone = { color: "#865116", tint: "#f2bc4e" };
const issueLabelLayouts = new Map();
const issueResize = new ResizeObserver(entries => {
  for (const { target } of entries) issueLabelLayouts.get(target)?.();
});
for (const layer of [issueLabels, issueRiskLabels]) issueResize.observe(layer);
let activeIssueExample = issueExampleButtons.find(button => button.getAttribute("aria-pressed") === "true");
setIssueTone(issueRiskCompare, sunscreenTone);

function setIssueTone(element, { color, tint }) {
  element.style.setProperty("--issue-accent", color);
  element.style.setProperty("--issue-tint", tint);
}

function drawIssueMarker(context, point, color) {
  context.beginPath();
  context.arc(...point, 6, 0, Math.PI * 2);
  context.fillStyle = color;
  context.fill();
  context.strokeStyle = "#ffffff";
  context.lineWidth = 2;
  context.stroke();
}

function renderIssueDiagram(context, layer, markers, routes, color, details, protectedSkin = false) {
  context.clearRect(0, 0, anatomyWidth, anatomyHeight);
  const organs = markers.filter(({ organ }) => organ).map(({ organ }) => organ);
  drawOrganHighlights(context, new Map(organs.map(organ => [organ, "focus"])), 1, protectedSkin ? sunscreenTone.color : color);
  const labelMask = organLabelMask(organs);
  const destinations = layer.querySelector(".route-destinations");
  const cargo = layer.querySelector(".route-cargo");
  destinations.replaceChildren();
  cargo.replaceChildren();

  function explanationLabel(text, name, accessibleName) {
    const label = createDiagramLabel(text, details.id, accessibleName);
    label.addEventListener("click", () => {
      const target = [...details.querySelectorAll("[data-issue-detail]")].find(item => item.dataset.issueDetail.split("และ").includes(name)) ?? details;
      target.tabIndex = -1;
      target.focus({ preventScroll: true });
      target.scrollIntoView({ block: "nearest" });
    });
    return label;
  }

  const arrowLabels = [];
  context.save();
  if (protectedSkin) context.globalAlpha = 0.34;
  for (const { points, text, label: preferredPoint, dashed } of routes) {
    drawAnatomyArrow(context, points, color, dashed);
    if (!text) continue;
    const entry = document.createElement("div");
    entry.className = "cargo-label";
    entry.style.setProperty("--cargo-color", color);
    const [tipX, tipY] = points.at(-1);
    const distance = ({ point: [x, y] }) => Math.hypot(x - tipX, y - tipY);
    const destination = markers.reduce((nearest, marker) => distance(marker) < distance(nearest) ? marker : nearest);
    const label = explanationLabel(text, destination.detailName ?? destination.name, text + " · ปลายทาง " + destination.name);
    entry.append(label);
    cargo.append(entry);
    const route = { points, distances: measurePath(points) };
    const pointsAlongArrow = Array.from({ length: 13 }, (_, index) => pointOnPath(route, index / 12));
    arrowLabels.push({ label, entry, pointsAlongArrow, preferredPoint });
  }
  context.restore();

  const organLabels = markers.map(({ name, detailName = name, point: [x, y], label: [labelX], markerColor = color }) => {
    drawIssueMarker(context, [x, y], markerColor);
    const label = explanationLabel(name, detailName);
    label.style.setProperty("--route-x", 100 * x / anatomyWidth + "%");
    label.style.setProperty("--route-y", 100 * y / anatomyHeight + "%");
    label.style.setProperty("--destination-color", markerColor);
    label.style.setProperty("--label-line", markerColor);
    destinations.append(label);
    return { label, x, y, side: labelX < x ? "left" : "right" };
  });

  const layout = () => {
    const { width, height } = layer.getBoundingClientRect();
    if (!width) return;
    const scale = width / anatomyWidth;
    const scalePoint = ({ x, y, bias = 0 }) => ({ x: x * scale, y: y * scale, bias });
    const arrowPoints = arrowLabels.map(({ pointsAlongArrow }) => pointsAlongArrow.map(scalePoint));
    const items = organLabels.map(({ label, x, y, side }) => ({ label, side, anchors: [scalePoint({ x, y })], avoid: arrowPoints.flat() }));
    for (const [index, { label, entry, pointsAlongArrow, preferredPoint }] of arrowLabels.entries()) {
      const [preferredX, preferredY] = preferredPoint ?? [pointsAlongArrow[6].x, pointsAlongArrow[6].y];
      const anchors = pointsAlongArrow.slice(2, -2).map(({ x, y }) => scalePoint({ x, y, bias: Math.hypot(x - preferredX, y - preferredY) * 0.4 }));
      items.push({ label, entry, anchors, avoid: arrowPoints.flatMap((points, other) => other === index ? [] : points) });
    }
    const markerBoxes = organLabels.map(scalePoint).map(({ x, y }) => ({ left: x - 9, right: x + 9, top: y - 9, bottom: y + 9 }));
    layoutAnatomyLabels(items, { bounds: { left: 0, top: 0, right: width, bottom: height }, scale, labelMask, markers: markerBoxes });
  };
  issueLabelLayouts.set(layer, layout);
  layout();
}

function createIssueRiskPath({ title, steps }, connected) {
  const path = document.createElement("div");
  const heading = document.createElement("h4");
  heading.textContent = title;
  const flow = document.createElement("ol");
  flow.className = "issue-risk-flow";
  flow.classList.toggle("has-connections", connected);
  flow.setAttribute("role", "list");
  for (const [name, detail] of steps) {
    const step = document.createElement("li");
    step.dataset.issueDetail = name;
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

function renderIssueRiskPath(path, tone, comparing = false) {
  const markers = path.parts.map(part => riskMarkers[part]);
  if (path.crystals) markers.push({ point: path.crystals[0], label: [324, 327], name: "ผลึกในไต", detailName: "ไต", markerColor: crystalTone.color });
  issueRiskCanvas.setAttribute("aria-label", "แผนภาพอวัยวะ " + [path.title, ...markers.map(({ name }) => name)].join(" · "));
  renderIssueDiagram(issueRiskContext, issueRiskLabels, markers, path.arrows ?? [], tone.color, issueRiskPath);
  if (path.crystals) {
    issueRiskContext.save();
    issueRiskContext.fillStyle = crystalTone.tint;
    issueRiskContext.strokeStyle = crystalTone.color;
    issueRiskContext.lineWidth = 1.5;
    for (const [x, y] of path.crystals) {
      issueRiskContext.beginPath();
      issueRiskContext.moveTo(x, y - 4.5);
      issueRiskContext.lineTo(x + 4, y);
      issueRiskContext.lineTo(x, y + 4.5);
      issueRiskContext.lineTo(x - 4, y);
      issueRiskContext.closePath();
      issueRiskContext.fill();
      issueRiskContext.stroke();
    }
    issueRiskContext.restore();
  }

  issueRiskPath.replaceChildren(createIssueRiskPath(path, !comparing || Boolean(path.arrows?.length)));
}

function showIssueRiskPath(path, tone) {
  const comparison = path.comparison;
  issueRiskCompare.hidden = !comparison;
  issueRiskCompare.setAttribute("aria-pressed", "false");
  issueRiskCompare.onclick = comparison ? () => {
    const comparing = issueRiskCompare.getAttribute("aria-pressed") !== "true";
    issueRiskCompare.setAttribute("aria-pressed", String(comparing));
    const view = comparing ? { parts: path.parts, ...comparison } : path;
    renderIssueRiskPath(view, comparing ? sunscreenTone : tone, comparing);
  } : null;
  renderIssueRiskPath(path, tone);
}

function renderIssueRisk(tone, { paths, sources }) {
  issueRiskChoices.replaceChildren();
  issueRiskChoices.hidden = paths.length < 2;
  if (paths.length > 1) {
    for (const [index, path] of paths.entries()) {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = path.choice ?? path.title;
      button.setAttribute("aria-controls", "issue-effect-content");
      button.setAttribute("aria-pressed", String(index === 0));
      button.addEventListener("click", () => {
        for (const choice of issueRiskChoices.children) choice.setAttribute("aria-pressed", String(choice === button));
        showIssueRiskPath(path, tone);
      });
      issueRiskChoices.append(button);
    }
  }
  showIssueRiskPath(paths[0], tone);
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
  issueSummary.textContent = protectedSkin ? factor.protectedSummary : factor.summary;
  issueProtection.hidden = !showingSun;
  issueCanvas.setAttribute("aria-label", "แผนภาพอวัยวะ " + factor.title);
  const markers = namedIssueMarkers(factor, protectedSkin ? sunscreenTone.color : factor.color);
  renderIssueDiagram(issueContext, issueLabels, markers, factor.routes, factor.color, issueSteps, protectedSkin);
  renderIssueSteps(issueSteps, markers);
}

function namedIssueMarkers(factor, markerColor = factor.color) {
  return factor.markers.map(marker => ({ ...marker, name: marker.name ?? organsById.get(marker.organ).name, markerColor }));
}

function renderIssueSteps(list, markers) {
  list.replaceChildren();
  for (const { name, detail } of markers) {
    if (!detail) continue;
    const item = document.createElement("div");
    item.dataset.issueDetail = name;
    const term = document.createElement("dt");
    const description = document.createElement("dd");
    term.textContent = name;
    description.textContent = detail;
    item.append(term, description);
    list.append(item);
  }
}

function renderMilkTeaComparison(factor) {
  const template = document.querySelector("#recipe-card-template");
  const recipeButtons = [...recipeComparison.querySelectorAll("[data-recipe]")];
  const recipeDigestion = document.querySelector("#recipe-digestion");
  const markers = namedIssueMarkers(factor);
  const addedSugar = { original: 24, "less-sweet": 12 };
  // USDA reference values for 200 g of unsweetened black tea and 100 g of whole milk.
  const baseSugar = 5.05;
  const baseEnergy = 2 + 61;
  const sugarEnergy = 4;
  const sugarReduction = addedSugar.original - addedSugar["less-sweet"];
  document.querySelector("#recipe-difference").textContent = `หวานน้อยลดน้ำตาล ${sugarReduction} กรัม และลดพลังงาน ${sugarReduction * sugarEnergy} kcal ต่อแก้ว`;
  renderIssueSteps(recipeDigestion, markers);
  const cards = recipeButtons.map(button => {
    const card = template.content.firstElementChild.cloneNode(true);
    const recipeName = button.textContent;
    const sugarAdded = addedSugar[button.dataset.recipe];
    const totalSugar = baseSugar + sugarAdded;
    const energy = baseEnergy + sugarAdded * sugarEnergy;
    card.id = button.getAttribute("aria-controls");
    card.querySelector("h4").textContent = recipeName;
    card.querySelector(".recipe-added-sugar").textContent = `เติมน้ำตาล ${sugarAdded} กรัม`;
    card.querySelector(".recipe-sugar strong").textContent = `≈ ${Math.round(totalSugar)}`;
    card.querySelector(".recipe-energy strong").textContent = `≈ ${energy}`;
    card.style.setProperty("--recipe-sugar-ratio", `${100 * totalSugar / (baseSugar + addedSugar.original)}%`);
    card.toggleAttribute("data-selected", button.getAttribute("aria-pressed") === "true");
    recipeDiagrams.append(card);

    const canvas = card.querySelector(".anatomy-overlay");
    canvas.setAttribute("aria-label", `เส้นทางของชานม${recipeName} จากปากผ่านลำไส้เล็กและดูดซึมเข้าสู่กระแสเลือด`);
    drawAnatomy(anatomyContext(card.querySelector(".anatomy-base")));
    const layer = card.querySelector(".issue-labels");
    renderIssueDiagram(anatomyContext(canvas), layer, markers, factor.routes, factor.color, recipeDigestion);
    issueResize.observe(layer);
    return card;
  });

  recipeButtons.forEach((button, index) => {
    button.addEventListener("click", () => {
      recipeButtons.forEach((other, otherIndex) => {
        other.setAttribute("aria-pressed", String(index === otherIndex));
        cards[otherIndex].toggleAttribute("data-selected", index === otherIndex);
      });
      if (cards[index].getBoundingClientRect().top >= window.innerHeight) cards[index].scrollIntoView({ block: "start" });
    });
  });
}

function selectIssueFactor(button) {
  activeIssueExample.setAttribute("aria-pressed", "false");
  activeIssueExample = button;
  button.setAttribute("aria-pressed", "true");
  const id = button.dataset.issueFactor;
  const factor = issueCases[id];
  setIssueTone(issueResult, factor);
  issueTitle.textContent = button.textContent;
  issueStageTitle.hidden = !factor.risk;
  issueAfter.hidden = !factor.risk;
  issueOutcomeSummary.textContent = factor.risk?.condition ?? "";
  renderIssueFactor(id);
  if (factor.risk) renderIssueRisk(factor, factor.risk);
  const showRecipes = id === "milk-tea";
  issueOpenRecipes.hidden = recipeComparison.hidden = !showRecipes;
  if (showRecipes && !recipeDiagrams.childElementCount) renderMilkTeaComparison(factor);
}

for (const button of issueExampleButtons) {
  setIssueTone(button, issueCases[button.dataset.issueFactor]);
  button.addEventListener("click", () => {
    if (button !== activeIssueExample) selectIssueFactor(button);
    issueTitle.focus({ preventScroll: true });
    const headingTop = issueTitle.getBoundingClientRect().top;
    if (headingTop < 0 || headingTop > window.innerHeight * 0.65) {
      issueResult.scrollIntoView({ block: "start" });
    }
  });
}
issueChangeExample.addEventListener("click", () => activeIssueExample.focus());
issueOpenRecipes.addEventListener("click", () => {
  recipeComparison.querySelector("h3").focus({ preventScroll: true });
  recipeComparison.scrollIntoView({ block: "start" });
});
issueSunscreen.addEventListener("change", () => renderIssueFactor("sun"));
selectIssueFactor(activeIssueExample);
