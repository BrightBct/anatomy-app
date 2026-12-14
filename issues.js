const swallowedPath = [[200, 127], [200, 169], [201, 236], [213, 264], [247, 277], [239, 300], [219, 315], [170, 336], [187, 354], [213, 358]];

const riskMarkers = {
  lungs: { organ: "lungs", name: "ปอด", point: [164, 229], label: [74, 198] },
  vessels: { organ: "vessels", name: "หลอดเลือด", point: [94, 271], label: [72, 334] },
  heart: { organ: "heart", name: "หัวใจ", point: [227, 236], label: [324, 219] },
  skin: { organ: "skin", name: "ผิวหนัง", point: [317, 336], label: [297, 392] },
  eyes: { organ: "eyes", name: "ดวงตา", point: [232, 98], label: [316, 74] },
  teeth: { organ: "teeth", name: "ฟัน", point: [201, 124], label: [296, 146] },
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
};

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
          parts: ["skin"],
          steps: [
            ["เซลล์ผิวหนัง", "รังสี UV ทำลายเซลล์ผิว เมื่อความเสียหายสะสม ผิวอาจแก่เร็วและเสี่ยงมะเร็งผิวหนังมากขึ้น"],
          ],
        },
        {
          title: "ผลต่อการมองเห็น",
          parts: ["eyes"],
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
          choice: "พลังงานเกิน",
          parts: ["adipose", "liver"],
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
          choice: "น้ำตาลกับฟัน",
          parts: ["teeth"],
          steps: [
            ["เคลือบฟัน", "แบคทีเรียในคราบฟันใช้น้ำตาลแล้วสร้างกรด กรดทำลายผิวฟันและเพิ่มความเสี่ยงฟันผุ"],
            ["เส้นประสาทในฟัน", "ถ้าฟันผุลึกถึงเนื้อเยื่อด้านใน อาจปวดฟันและเคี้ยวลำบาก"],
          ],
        },
        {
          title: "ถ้าดื่มจนได้พลังงานเกินและไขมันสะสมมากขึ้น",
          choice: "พลังงานเกินและภาวะดื้อต่ออินซูลิน",
          parts: ["adipose", "liver", "muscle", "pancreas"],
          arrows: [
            { points: [[243, 426], [191, 410], [147, 385], [166, 279]], text: "ดื้อต่ออินซูลิน", label: [125, 389] },
            { points: [[258, 424], [286, 390], [306, 353], [311, 305]], text: "ดื้อต่ออินซูลิน", label: [308, 371] },
            { points: [[174, 265], [188, 233], [218, 236], [224, 298]], text: "ต้องใช้อินซูลินเพิ่ม", label: [205, 219] },
            { points: [[303, 299], [274, 319], [233, 309]] },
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
      { points: swallowedPath },
      { points: [[213, 358], [160, 345], [120, 331], [93, 315]], dashed: true },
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
    routes: [{ points: swallowedPath }],
    risk: {
      condition: "เมื่อได้รับสารอาหารต่ำกว่าที่ร่างกายต้องการต่อเนื่อง ผลขึ้นอยู่กับชนิดของสารอาหารที่ได้รับไม่พอ",
      paths: [
        {
          title: "เมื่อได้พลังงานและโปรตีนไม่พอ",
          choice: "พลังงานและโปรตีนไม่พอ",
          parts: ["intestine", "muscle"],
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
      { points: swallowedPath },
      { points: [[213, 358], [160, 345], [120, 331], [93, 315]], dashed: true },
    ],
    risk: {
      condition: "ดื่มน้ำ RO ที่ได้มาตรฐานเป็นประจำได้ ประเด็นเรื่องแร่ธาตุขึ้นอยู่กับปริมาณรวมจากอาหารและเครื่องดื่ม โดยเฉพาะถ้าอาหารให้แคลเซียมหรือแมกนีเซียมน้อยอยู่แล้ว",
      paths: [
        {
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
        },
        {
          title: "เมื่อได้รับแคลเซียมรวมไม่พอเป็นเวลานาน",
          choice: "ได้รับแคลเซียมรวมไม่พอ",
          parts: ["intestine", "bone"],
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
const issueRiskChoices = document.querySelector("#issue-risk-choices");
const issueRiskCanvas = document.querySelector("#issue-risk-anatomy");
const issueRiskContext = anatomyContext(issueRiskCanvas);
const issueRiskLabels = document.querySelector("#issue-risk-labels");
const issueRiskCaption = document.querySelector("#issue-risk-caption");
const issueRiskPath = document.querySelector("#issue-risk-path");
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

function drawIssueMarker(context, point, label, color) {
  context.beginPath();
  context.moveTo(...point);
  context.lineTo(...label);
  context.strokeStyle = color;
  context.lineWidth = 1.8;
  context.stroke();
  context.beginPath();
  context.arc(...point, 4.8, 0, Math.PI * 2);
  context.fillStyle = color;
  context.fill();
  context.strokeStyle = "#ffffff";
  context.stroke();
}

function drawIssueBody(context, markers, tone) {
  context.clearRect(0, 0, anatomyWidth, anatomyHeight);
  context.save();
  context.globalAlpha = 0.52;
  drawAnatomy(context);
  context.restore();
  const highlights = new Map(markers.filter(({ organ }) => organ).map(({ organ }) => [organ, "focus"]));
  drawOrganHighlights(context, highlights, 1, tone);
}

function placeIssueLabel(layer, text, [x, y], tone, className = "") {
  const label = document.createElement("span");
  label.className = className;
  label.textContent = text;
  setIssueTone(label, tone);
  label.style.left = (x / anatomyWidth * 100) + "%";
  label.style.top = (y / anatomyHeight * 100) + "%";
  layer.append(label);
}

function createIssueRiskPath({ title, steps }) {
  const path = document.createElement("div");
  const heading = document.createElement("h3");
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

function renderIssueRiskPath(path, tone) {
  const markers = path?.parts.map(part => riskMarkers[part]) ?? [];
  const title = path?.title ?? issueCases.normal.title;
  issueRiskLabels.replaceChildren();
  issueRiskCanvas.setAttribute("aria-label", "แผนภาพอวัยวะ " + [title, ...markers.map(({ name }) => name)].join(" · "));
  issueRiskCaption.hidden = !path;
  drawIssueBody(issueRiskContext, markers, tone);

  for (const { points, text, label } of path?.arrows ?? []) {
    drawAnatomyArrow(issueRiskContext, points, tone.color, false, 3.8);
    if (text) placeIssueLabel(issueRiskLabels, text, label, tone, "issue-arrow-label");
  }
  for (const { point, label, name } of markers) {
    drawIssueMarker(issueRiskContext, point, label, tone.color);
    placeIssueLabel(issueRiskLabels, name, label, tone);
  }

  if (path) {
    issueRiskPath.replaceChildren(createIssueRiskPath(path));
  } else {
    const heading = document.createElement("h3");
    heading.textContent = title;
    const detail = document.createElement("p");
    detail.textContent = issueCases.normal.summary;
    issueRiskPath.replaceChildren(heading, detail);
  }
}

function renderIssueRisk(tone, { condition = issueRiskPrompt, paths = [], sources = [] } = {}) {
  issueRiskCondition.textContent = condition;
  issueRiskChoices.replaceChildren();
  issueRiskChoices.hidden = paths.length < 2;
  if (paths.length > 1) {
    for (const [index, path] of paths.entries()) {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = path.choice ?? path.title;
      button.setAttribute("aria-controls", "issue-risk-result");
      button.setAttribute("aria-pressed", String(index === 0));
      button.addEventListener("click", () => {
        for (const choice of issueRiskChoices.children) choice.setAttribute("aria-pressed", String(choice === button));
        renderIssueRiskPath(path, tone);
      });
      issueRiskChoices.append(button);
    }
  }
  renderIssueRiskPath(paths[0], tone);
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
  issueProtection.hidden = !showingSun;
  issueCanvas.setAttribute("aria-label", "แผนภาพอวัยวะ " + factor.title);
  issueLabels.replaceChildren();
  issueSteps.replaceChildren();

  drawIssueBody(issueContext, factor.markers, protectedSkin ? sunscreenTone : factor);
  issueContext.save();
  if (protectedSkin) issueContext.globalAlpha = 0.34;
  for (const { points, dashed } of factor.routes) drawAnatomyArrow(issueContext, points, factor.color, dashed, 4.2);
  issueContext.restore();

  for (const { organ, name = organsById.get(organ)?.name, point, label, detail } of factor.markers) {
    const tone = protectedSkin && organ === "skin" ? sunscreenTone : factor;
    drawIssueMarker(issueContext, point, label, tone.color);
    placeIssueLabel(issueLabels, name, label, tone);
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

function selectIssueFactor(id) {
  const factor = issueCases[id];
  renderIssueFactor(id);
  renderIssueRisk(factor, factor.risk);
}

issueSunscreen.addEventListener("change", () => renderIssueFactor("sun"));
for (const button of issueButtons) {
  setIssueTone(button, issueCases[button.dataset.issueFactor]);
  button.addEventListener("click", () => selectIssueFactor(button.dataset.issueFactor));
}
selectIssueFactor("normal");
