/* 商品資料（超市目錄） */
window.LaneMartCatalog = {
  apple: {
    id: "apple",
    name: "富士蘋果",
    pack: "約 600g／份",
    price: 22,
    was: 28,
    category: "蔬果",
    cat: "produce",
    unit: "約 600g／份",
    image: "images/apple.jpg",
    badge: "限時優惠",
    stock: 48,
    sku: "A01",
    desc: "產地直送，口感脆甜多汁，適合生食或切盤。每日新鮮到店。",
    points: ["當日上架", "冷藏保鮮", "可生食"],
    sketchfab: {
      uid: "03befa0b4b1b45c88bc5aa593cc72aab",
      title: "Apple Fruit Low Poly",
      author: "Askip Studio",
      url: "https://sketchfab.com/3d-models/apple-fruit-low-poly-03befa0b4b1b45c88bc5aa593cc72aab"
    }
  },
  banana: {
    id: "banana",
    name: "菲律賓香蕉",
    pack: "約 800g／梳",
    price: 14,
    was: 0,
    category: "蔬果",
    cat: "produce",
    unit: "約 800g／梳",
    image: "images/banana.jpg",
    badge: "",
    stock: 70,
    sku: "A02",
    desc: "香甜軟糯，適合早餐或打成果昔。",
    points: ["甜美軟熟", "方便攜帶", "高鉀"]
  },
  orange: {
    id: "orange",
    name: "新奇士橙",
    pack: "4 個／袋",
    price: 28,
    was: 34,
    category: "蔬果",
    cat: "produce",
    unit: "4 個／袋",
    image: "images/orange.jpg",
    badge: "限時優惠",
    stock: 40,
    sku: "A03",
    desc: "皮薄多汁，酸甜適中，榨汁或生食皆宜。",
    points: ["多汁", "維他命 C", "當季"]
  },
  strawberry: {
    id: "strawberry",
    name: "鮮草莓",
    pack: "250g／盒",
    price: 38,
    was: 0,
    category: "蔬果",
    cat: "produce",
    unit: "250g／盒",
    image: "images/strawberry.jpg",
    badge: "季節限定",
    stock: 22,
    sku: "A04",
    desc: "鮮紅香甜，適合甜品與鮮食。",
    points: ["鮮甜", "盒裝保鮮", "季節限定"]
  },
  grapes: {
    id: "grapes",
    name: "無籽葡萄",
    pack: "500g／串",
    price: 36,
    was: 42,
    category: "蔬果",
    cat: "produce",
    unit: "500g／串",
    image: "images/grapes.jpg",
    badge: "限時優惠",
    stock: 28,
    sku: "A05",
    desc: "顆粒飽滿，清甜多汁。",
    points: ["無籽", "冷藏保存", "即食"]
  },
  spinach: {
    id: "spinach",
    name: "有機菠菜",
    pack: "250g／包",
    price: 16,
    was: 0,
    category: "蔬果",
    cat: "produce",
    unit: "250g／包",
    image: "images/spinach.jpg",
    badge: "有機",
    stock: 25,
    sku: "V01",
    desc: "有機種植，葉片鮮嫩。宜清炒、煮湯或沙律。",
    points: ["有機種植", "洗淨即可烹調", "當季鮮貨"],
    sketchfab: {
      uid: "1dfd949d61ae4d378d7c65571746f693",
      title: "Lettuce",
      author: "SirWyrm",
      url: "https://sketchfab.com/3d-models/lettuce-1dfd949d61ae4d378d7c65571746f693",
      note: "葉菜類示意模型"
    }
  },
  lettuce: {
    id: "lettuce",
    name: "羅馬生菜",
    pack: "1 棵",
    price: 15,
    was: 0,
    category: "蔬果",
    cat: "produce",
    unit: "1 棵",
    image: "images/lettuce.jpg",
    badge: "",
    stock: 30,
    sku: "V02",
    desc: "清脆爽口，沙律與漢堡夾菜首選。",
    points: ["清脆", "低卡", "即食葉菜"]
  },
  tomato: {
    id: "tomato",
    name: "新鮮番茄",
    pack: "500g／份",
    price: 12,
    was: 0,
    category: "蔬果",
    cat: "produce",
    unit: "500g／份",
    image: "images/tomato.jpg",
    badge: "",
    stock: 55,
    sku: "V03",
    desc: "色澤紅潤，適合炒蛋、煮湯與沙律。",
    points: ["家常必備", "多汁", "每日到店"]
  },
  carrot: {
    id: "carrot",
    name: "新鮮紅蘿蔔",
    pack: "500g／份",
    price: 10,
    was: 0,
    category: "蔬果",
    cat: "produce",
    unit: "500g／份",
    image: "images/carrot.jpg",
    badge: "",
    stock: 60,
    sku: "V04",
    desc: "甘甜爽脆，適合清炒、炆煮或榨汁。",
    points: ["甘甜", "耐存放", "膳食纖維"]
  },
  broccoli: {
    id: "broccoli",
    name: "西蘭花",
    pack: "約 400g／棵",
    price: 18,
    was: 0,
    category: "蔬果",
    cat: "produce",
    unit: "約 400g／棵",
    image: "images/broccoli.jpg",
    badge: "",
    stock: 35,
    sku: "V05",
    desc: "花球緊實翠綠，清炒或蒸煮皆宜。",
    points: ["翠綠新鮮", "高纖", "快煮"]
  },
  cucumber: {
    id: "cucumber",
    name: "青瓜",
    pack: "2 條／份",
    price: 9,
    was: 0,
    category: "蔬果",
    cat: "produce",
    unit: "2 條／份",
    image: "images/cucumber.jpg",
    badge: "",
    stock: 45,
    sku: "V06",
    desc: "清爽脆口，適合沙律與涼拌。",
    points: ["清爽", "低卡", "即食"]
  },
  potato: {
    id: "potato",
    name: "馬鈴薯",
    pack: "1kg／袋",
    price: 16,
    was: 0,
    category: "蔬果",
    cat: "produce",
    unit: "1kg／袋",
    image: "images/potato.jpg",
    badge: "",
    stock: 80,
    sku: "V07",
    desc: "粉糯適中，適合焗、炸與炆煮。",
    points: ["家常主食", "耐存放", "多用途"]
  },
  onion: {
    id: "onion",
    name: "黃洋葱",
    pack: "500g／份",
    price: 8,
    was: 0,
    category: "蔬果",
    cat: "produce",
    unit: "500g／份",
    image: "images/onion.jpg",
    badge: "",
    stock: 70,
    sku: "V08",
    desc: "炒香後甜味明顯，煮食基底必備。",
    points: ["煮食必備", "耐存放", "提味"]
  },

  milk: {
    id: "milk",
    name: "全脂鮮奶",
    pack: "1L／瓶",
    price: 26,
    was: 0,
    category: "乳品",
    cat: "dairy",
    unit: "1L／瓶",
    image: "images/milk.jpg",
    badge: "冷藏",
    stock: 36,
    sku: "D01",
    desc: "全脂鮮奶，乳香濃郁。全程冷藏配送，到店即上架。",
    points: ["冷藏品", "當日配送", "密封包裝"],
    sketchfab: {
      uid: "f9a9d31a97734b91b83d62de7cfa5aa8",
      title: "CC0 - Milk Carton",
      author: "plaggy",
      url: "https://sketchfab.com/3d-models/cc0-milk-carton-f9a9d31a97734b91b83d62de7cfa5aa8"
    }
  },
  eggs: {
    id: "eggs",
    name: "新鮮雞蛋",
    pack: "6 隻／盒",
    price: 18,
    was: 22,
    category: "乳品蛋類",
    cat: "dairy",
    unit: "6 隻／盒",
    image: "images/eggs.jpg",
    badge: "熱賣",
    stock: 60,
    sku: "D02",
    desc: "蛋黃飽滿，適合煎蛋、蒸蛋與烘焙。每日檢查效期。",
    points: ["新鮮到店", "盒裝保護", "家常必備"],
    sketchfab: {
      uid: "30a474ccab6b4c8ab879b39aa54629da",
      title: "Egg",
      author: "Alexandraws",
      url: "https://sketchfab.com/3d-models/egg-30a474ccab6b4c8ab879b39aa54629da"
    }
  },
  yogurt: {
    id: "yogurt",
    name: "原味乳酪",
    pack: "4 杯／組",
    price: 24,
    was: 0,
    category: "乳品",
    cat: "dairy",
    unit: "4 杯／組",
    image: "images/yogurt.jpg",
    badge: "冷藏",
    stock: 40,
    sku: "D03",
    desc: "口感滑順，可加水果或麥片食用。",
    points: ["冷藏", "蛋白質", "即食"]
  },
  cheese: {
    id: "cheese",
    name: "車打芝士片",
    pack: "12 片／包",
    price: 29,
    was: 0,
    category: "乳品",
    cat: "dairy",
    unit: "12 片／包",
    image: "images/cheese.jpg",
    badge: "冷藏",
    stock: 32,
    sku: "D04",
    desc: "融化快，適合三文治與漢堡。",
    points: ["易溶", "早餐搭配", "冷藏"]
  },
  butter: {
    id: "butter",
    name: "無鹽牛油",
    pack: "227g／塊",
    price: 32,
    was: 0,
    category: "乳品",
    cat: "dairy",
    unit: "227g／塊",
    image: "images/butter.jpg",
    badge: "冷藏",
    stock: 28,
    sku: "D05",
    desc: "烘焙與煎炒皆宜，奶香濃郁。",
    points: ["無鹽", "烘焙適用", "冷藏"]
  },

  bread: {
    id: "bread",
    name: "全麥吐司",
    pack: "1 條",
    price: 24,
    was: 0,
    category: "烘焙",
    cat: "bakery",
    unit: "1 條",
    image: "images/bread.jpg",
    badge: "當日烘焙",
    stock: 20,
    sku: "B01",
    desc: "烘焙當日出品，口感扎實，帶有全麥香氣。",
    points: ["當日烘焙", "無多餘添加", "早餐首選"],
    sketchfab: {
      uid: "c68c30014fc54888b3ba0eb17fa46414",
      title: "Loaf of Bread",
      author: "Meerschaum Digital",
      url: "https://sketchfab.com/3d-models/loaf-of-bread-c68c30014fc54888b3ba0eb17fa46414"
    }
  },
  croissant: {
    id: "croissant",
    name: "牛角包",
    pack: "2 件／袋",
    price: 22,
    was: 0,
    category: "烘焙",
    cat: "bakery",
    unit: "2 件／袋",
    image: "images/croissant.jpg",
    badge: "當日烘焙",
    stock: 18,
    sku: "B02",
    desc: "層次分明，外脆內軟，奶香濃郁。",
    points: ["酥脆", "當日出品", "下午茶"]
  },
  bagel: {
    id: "bagel",
    name: "原味貝果",
    pack: "2 個／袋",
    price: 20,
    was: 0,
    category: "烘焙",
    cat: "bakery",
    unit: "2 個／袋",
    image: "images/bagel.jpg",
    badge: "",
    stock: 24,
    sku: "B03",
    desc: "口感有嚼勁，可配乳酪或火腿。",
    points: ["有嚼勁", "早餐", "可烤熱"]
  },
  muffin: {
    id: "muffin",
    name: "藍莓鬆餅",
    pack: "2 件／盒",
    price: 26,
    was: 30,
    category: "烘焙",
    cat: "bakery",
    unit: "2 件／盒",
    image: "images/muffin.jpg",
    badge: "限時優惠",
    stock: 16,
    sku: "B04",
    desc: "鬆軟香甜，內含藍莓果粒。",
    points: ["香甜", "下午茶", "即食"]
  },

  juice: {
    id: "juice",
    name: "鮮搾橙汁",
    pack: "1L／瓶",
    price: 32,
    was: 36,
    category: "飲品",
    cat: "drinks",
    unit: "1L／瓶",
    image: "images/juice.jpg",
    badge: "新鮮搾取",
    stock: 18,
    sku: "R01",
    desc: "鮮搾橙汁，無添加糖。冰鎮後風味更佳。",
    points: ["無添加糖", "冷藏保存", "開封後盡快飲用"],
    sketchfab: {
      uid: "c5ceee8f586f41268e71e7aa66be8fde",
      title: "Orange Juice Box + Milk Carton",
      author: "Mykola Dosenko / myk31",
      url: "https://sketchfab.com/3d-models/orange-juice-box-milk-carton-c5ceee8f586f41268e71e7aa66be8fde"
    }
  },
  water: {
    id: "water",
    name: "礦泉水",
    pack: "6 × 500ml",
    price: 18,
    was: 0,
    category: "飲品",
    cat: "drinks",
    unit: "6 × 500ml",
    image: "images/water.jpg",
    badge: "",
    stock: 90,
    sku: "R02",
    desc: "清爽純淨，日常補水必備。",
    points: ["便利裝", "家庭裝", "即飲"]
  },
  greentea: {
    id: "greentea",
    name: "日式綠茶",
    pack: "500ml／瓶",
    price: 12,
    was: 0,
    category: "飲品",
    cat: "drinks",
    unit: "500ml／瓶",
    image: "images/greentea.jpg",
    badge: "",
    stock: 50,
    sku: "R03",
    desc: "清香回甘，無糖配方。",
    points: ["無糖", "清爽", "即飲"]
  },
  coffee: {
    id: "coffee",
    name: "即飲咖啡",
    pack: "250ml／罐",
    price: 15,
    was: 18,
    category: "飲品",
    cat: "drinks",
    unit: "250ml／罐",
    image: "images/coffee.jpg",
    badge: "限時優惠",
    stock: 42,
    sku: "R04",
    desc: "香濃順口，適合上班提神。",
    points: ["即飲", "香濃", "便利"]
  },
  cola: {
    id: "cola",
    name: "可樂",
    pack: "330ml／罐",
    price: 8,
    was: 0,
    category: "飲品",
    cat: "drinks",
    unit: "330ml／罐",
    image: "images/cola.jpg",
    badge: "",
    stock: 100,
    sku: "R05",
    desc: "氣泡清爽，冰鎮更佳。",
    points: ["氣泡", "派對", "冰鎮"]
  },

  chips: {
    id: "chips",
    name: "原味薯片",
    pack: "110g／包",
    price: 16,
    was: 0,
    category: "零食",
    cat: "snacks",
    unit: "110g／包",
    image: "images/chips.jpg",
    badge: "",
    stock: 55,
    sku: "N01",
    desc: "香脆可口，電影時光良伴。",
    points: ["香脆", "分享裝", "即開即食"]
  },
  cookies: {
    id: "cookies",
    name: "朱古力曲奇",
    pack: "200g／盒",
    price: 28,
    was: 32,
    category: "零食",
    cat: "snacks",
    unit: "200g／盒",
    image: "images/cookies.jpg",
    badge: "限時優惠",
    stock: 34,
    sku: "N02",
    desc: "香酥帶朱古力粒，下午茶首選。",
    points: ["香酥", "朱古力", "分享"]
  },
  nuts: {
    id: "nuts",
    name: "綜合堅果",
    pack: "200g／罐",
    price: 42,
    was: 0,
    category: "零食",
    cat: "snacks",
    unit: "200g／罐",
    image: "images/nuts.jpg",
    badge: "",
    stock: 26,
    sku: "N03",
    desc: "杏仁、腰果等綜合，健康小食。",
    points: ["高蛋白", "無添加糖", "便攜"]
  },
  chocolate: {
    id: "chocolate",
    name: "黑朱古力",
    pack: "100g／塊",
    price: 25,
    was: 0,
    category: "零食",
    cat: "snacks",
    unit: "100g／塊",
    image: "images/chocolate.jpg",
    badge: "",
    stock: 40,
    sku: "N04",
    desc: "可可香濃，微苦回甘。",
    points: ["可可香", "甜品", "禮物"]
  },

  rice: {
    id: "rice",
    name: "泰國香米",
    pack: "5kg／袋",
    price: 78,
    was: 88,
    category: "乾貨",
    cat: "pantry",
    unit: "5kg／袋",
    image: "images/rice.jpg",
    badge: "限時優惠",
    stock: 40,
    sku: "P01",
    desc: "粒粒分明，飯香濃郁，家庭裝更抵。",
    points: ["家庭裝", "飯香", "日常主食"]
  },
  pasta: {
    id: "pasta",
    name: "意大利粉",
    pack: "500g／包",
    price: 14,
    was: 0,
    category: "乾貨",
    cat: "pantry",
    unit: "500g／包",
    image: "images/pasta.jpg",
    badge: "",
    stock: 48,
    sku: "P02",
    desc: "煮熟後有彈性，配番茄或白汁皆宜。",
    points: ["易煮", "耐存放", "多用途"]
  },
  oliveoil: {
    id: "oliveoil",
    name: "特級初榨橄欖油",
    pack: "500ml／瓶",
    price: 68,
    was: 0,
    category: "乾貨",
    cat: "pantry",
    unit: "500ml／瓶",
    image: "images/oliveoil.jpg",
    badge: "",
    stock: 22,
    sku: "P03",
    desc: "適合沙律與低溫烹調，果香清新。",
    points: ["初榨", "沙律", "健康油脂"]
  },
  soysauce: {
    id: "soysauce",
    name: "生抽",
    pack: "500ml／瓶",
    price: 19,
    was: 0,
    category: "乾貨",
    cat: "pantry",
    unit: "500ml／瓶",
    image: "images/soysauce.jpg",
    badge: "",
    stock: 50,
    sku: "P04",
    desc: "提鮮上色，中式煮食必備調味。",
    points: ["提鮮", "家常調味", "耐用"]
  },

  dumplings: {
    id: "dumplings",
    name: "急凍餃類",
    pack: "500g／包",
    price: 36,
    was: 0,
    category: "急凍",
    cat: "frozen",
    unit: "500g／包",
    image: "images/dumplings.jpg",
    badge: "急凍",
    stock: 30,
    sku: "F01",
    desc: "水煮或蒸煮皆可，方便快捷的一餐。",
    points: ["急凍保鮮", "方便煮食", "家庭裝"]
  },
  icecream: {
    id: "icecream",
    name: "香草雪糕",
    pack: "473ml／杯",
    price: 45,
    was: 52,
    category: "急凍",
    cat: "frozen",
    unit: "473ml／杯",
    image: "images/icecream.jpg",
    badge: "限時優惠",
    stock: 20,
    sku: "F02",
    desc: "幼滑香草味，甜品時間必備。",
    points: ["急凍", "幼滑", "分享裝"]
  },
  frozenpeas: {
    id: "frozenpeas",
    name: "急凍青豆",
    pack: "500g／包",
    price: 18,
    was: 0,
    category: "急凍",
    cat: "frozen",
    unit: "500g／包",
    image: "images/frozenpeas.jpg",
    badge: "急凍",
    stock: 35,
    sku: "F03",
    desc: "顆粒翠綠，炒飯與湯品好幫手。",
    points: ["急凍保鮮", "免洗切", "快煮"]
  },

  chicken: {
    id: "chicken",
    name: "新鮮雞胸",
    pack: "約 400g／包",
    price: 38,
    was: 0,
    category: "肉類海鮮",
    cat: "meat",
    unit: "約 400g／包",
    image: "images/chicken.jpg",
    badge: "冷藏",
    stock: 24,
    sku: "M01",
    desc: "瘦肉率高，適合煎、烤或沙律。",
    points: ["高蛋白", "冷藏", "低脂"]
  },
  salmon: {
    id: "salmon",
    name: "三文魚扒",
    pack: "約 250g／件",
    price: 58,
    was: 68,
    category: "肉類海鮮",
    cat: "meat",
    unit: "約 250g／件",
    image: "images/salmon.jpg",
    badge: "限時優惠",
    stock: 16,
    sku: "M02",
    desc: "油脂豐富，煎烤或刺身（視新鮮度）皆宜。",
    points: ["富含 Omega-3", "冷藏", "快煮"]
  },
  shrimp: {
    id: "shrimp",
    name: "急凍大蝦",
    pack: "300g／包",
    price: 48,
    was: 0,
    category: "肉類海鮮",
    cat: "meat",
    unit: "300g／包",
    image: "images/shrimp.jpg",
    badge: "急凍",
    stock: 22,
    sku: "M03",
    desc: "肉質彈牙，適合炒、煮湯或焗。",
    points: ["急凍", "彈牙", "宴客"]
  },
watermelon: {
    id: "watermelon", name: "西瓜", pack: "約 2.5kg／個", price: 48, was: 58,
    category: "蔬果", cat: "produce", unit: "約 2.5kg／個", image: "images/watermelon.jpg",
    badge: "限時優惠", stock: 18, sku: "A06",
    desc: "清甜多汁，夏日消暑首選。", points: ["多汁", "消暑", "分享裝"]
  },
  pineapple: {
    id: "pineapple", name: "新鮮鳳梨", pack: "1 個", price: 32, was: 0,
    category: "蔬果", cat: "produce", unit: "1 個", image: "images/pineapple.jpg",
    badge: "", stock: 22, sku: "A07",
    desc: "酸甜適中，可鮮食或煮糖水。", points: ["香甜", "維他命 C", "當季"]
  },
  mango: {
    id: "mango", name: "泰國芒果", pack: "2 個／份", price: 36, was: 0,
    category: "蔬果", cat: "produce", unit: "2 個／份", image: "images/mango.jpg",
    badge: "季節限定", stock: 20, sku: "A08",
    desc: "肉質細滑，香味濃郁。", points: ["香甜", "細滑", "甜品"]
  },
  lemon: {
    id: "lemon", name: "新鮮檸檬", pack: "4 個／袋", price: 16, was: 0,
    category: "蔬果", cat: "produce", unit: "4 個／袋", image: "images/lemon.jpg",
    badge: "", stock: 40, sku: "A09",
    desc: "酸香清爽，適合飲品與調味。", points: ["酸香", "調味", "榨汁"]
  },
  avocado: {
    id: "avocado", name: "熟成牛油果", pack: "2 個／份", price: 34, was: 0,
    category: "蔬果", cat: "produce", unit: "2 個／份", image: "images/avocado.jpg",
    badge: "", stock: 26, sku: "A10",
    desc: "奶香綿密，沙律與多士好拍檔。", points: ["健康油脂", "即食", "沙律"]
  },
  pear: {
    id: "pear", name: "豐水梨", pack: "3 個／袋", price: 26, was: 0,
    category: "蔬果", cat: "produce", unit: "3 個／袋", image: "images/pear.jpg",
    badge: "", stock: 30, sku: "A11",
    desc: "清甜多汁，口感爽脆。", points: ["清甜", "爽脆", "鮮食"]
  },
  peach: {
    id: "peach", name: "水蜜桃", pack: "4 個／盒", price: 42, was: 48,
    category: "蔬果", cat: "produce", unit: "4 個／盒", image: "images/peach.jpg",
    badge: "限時優惠", stock: 18, sku: "A12",
    desc: "香氣濃郁，果肉柔軟多汁。", points: ["香甜", "季節", "甜品"]
  },
  kiwi: {
    id: "kiwi", name: "奇異果", pack: "6 個／盒", price: 28, was: 0,
    category: "蔬果", cat: "produce", unit: "6 個／盒", image: "images/kiwi.jpg",
    badge: "", stock: 28, sku: "A13",
    desc: "酸甜可口，富含維他命 C。", points: ["維他命 C", "酸甜", "即食"]
  },
  blueberry: {
    id: "blueberry", name: "新鮮藍莓", pack: "125g／盒", price: 35, was: 0,
    category: "蔬果", cat: "produce", unit: "125g／盒", image: "images/blueberry.jpg",
    badge: "", stock: 24, sku: "A14",
    desc: "顆粒飽滿，可加乳酪或麥片。", points: ["抗氧化", "即食", "早餐"]
  },
  corn: {
    id: "corn", name: "甜玉米", pack: "2 條／份", price: 14, was: 0,
    category: "蔬果", cat: "produce", unit: "2 條／份", image: "images/corn.jpg",
    badge: "", stock: 36, sku: "V09",
    desc: "甜美飽滿，蒸煮或燒烤皆宜。", points: ["甜美", "纖維", "快煮"]
  },
  mushroom: {
    id: "mushroom", name: "白蘑菇", pack: "200g／盒", price: 15, was: 0,
    category: "蔬果", cat: "produce", unit: "200g／盒", image: "images/mushroom.jpg",
    badge: "", stock: 32, sku: "V10",
    desc: "鮮嫩可口，炒菜與湯品適用。", points: ["鮮嫩", "快炒", "湯品"]
  },
  garlic: {
    id: "garlic", name: "新鮮蒜頭", pack: "250g／份", price: 9, was: 0,
    category: "蔬果", cat: "produce", unit: "250g／份", image: "images/garlic.jpg",
    badge: "", stock: 60, sku: "V11",
    desc: "煮食提味必備，香氣濃郁。", points: ["提味", "耐存放", "煮食"]
  },
  ginger: {
    id: "ginger", name: "新鮮薑", pack: "200g／份", price: 8, was: 0,
    category: "蔬果", cat: "produce", unit: "200g／份", image: "images/ginger.jpg",
    badge: "", stock: 50, sku: "V12",
    desc: "辛香暖胃，煲湯炒菜常用。", points: ["辛香", "煲湯", "調味"]
  },
  cabbage: {
    id: "cabbage", name: "椰菜", pack: "約 1kg／個", price: 12, was: 0,
    category: "蔬果", cat: "produce", unit: "約 1kg／個", image: "images/cabbage.jpg",
    badge: "", stock: 28, sku: "V13",
    desc: "清甜爽脆，炒、炆、沙律皆可。", points: ["家常", "爽脆", "多用途"]
  },
  pepper: {
    id: "pepper", name: "紅甜椒", pack: "2 個／份", price: 16, was: 0,
    category: "蔬果", cat: "produce", unit: "2 個／份", image: "images/pepper.jpg",
    badge: "", stock: 30, sku: "V14",
    desc: "色澤鮮豔，微甜爽口。", points: ["微甜", "色彩", "快炒"]
  },
  eggplant: {
    id: "eggplant", name: "茄子", pack: "2 條／份", price: 13, was: 0,
    category: "蔬果", cat: "produce", unit: "2 條／份", image: "images/eggplant.jpg",
    badge: "", stock: 26, sku: "V15",
    desc: "適合紅燒、蒸或煎炸。", points: ["綿軟", "中菜", "易煮"]
  },
  celery: {
    id: "celery", name: "西芹", pack: "約 400g／份", price: 14, was: 0,
    category: "蔬果", cat: "produce", unit: "約 400g／份", image: "images/celery.jpg",
    badge: "", stock: 24, sku: "V16",
    desc: "清脆芳香，沙律與炒菜適用。", points: ["清脆", "低卡", "沙律"]
  },
  asparagus: {
    id: "asparagus", name: "蘆筍", pack: "200g／束", price: 28, was: 0,
    category: "蔬果", cat: "produce", unit: "200g／束", image: "images/asparagus.jpg",
    badge: "", stock: 18, sku: "V17",
    desc: "鮮嫩爽口，清炒或焗烤皆宜。", points: ["鮮嫩", "快煮", "宴客"]
  },

  skimmilk: {
    id: "skimmilk", name: "低脂鮮奶", pack: "1L／瓶", price: 24, was: 0,
    category: "乳品", cat: "dairy", unit: "1L／瓶", image: "images/skimmilk.jpg",
    badge: "冷藏", stock: 34, sku: "D06",
    desc: "較低脂肪，日常飲用更清爽。", points: ["低脂", "冷藏", "日常"]
  },
  cream: {
    id: "cream", name: "淡忌廉", pack: "250ml／盒", price: 22, was: 0,
    category: "乳品", cat: "dairy", unit: "250ml／盒", image: "images/cream.jpg",
    badge: "冷藏", stock: 20, sku: "D07",
    desc: "烘焙與咖啡必備，奶香濃郁。", points: ["烘焙", "咖啡", "冷藏"]
  },

  donut: {
    id: "donut", name: "糖霜冬甩", pack: "4 件／盒", price: 28, was: 0,
    category: "烘焙", cat: "bakery", unit: "4 件／盒", image: "images/donut.jpg",
    badge: "當日烘焙", stock: 16, sku: "B05",
    desc: "鬆軟香甜，下午茶分享裝。", points: ["香甜", "分享", "即食"]
  },
  cake: {
    id: "cake", name: "朱古力蛋糕", pack: "1 件", price: 48, was: 55,
    category: "烘焙", cat: "bakery", unit: "1 件", image: "images/cake.jpg",
    badge: "限時優惠", stock: 10, sku: "B06",
    desc: "濃郁朱古力，慶祝時刻首選。", points: ["濃郁", "甜品", "分享"]
  },
  baguette: {
    id: "baguette", name: "法式長棍", pack: "1 條", price: 18, was: 0,
    category: "烘焙", cat: "bakery", unit: "1 條", image: "images/baguette.jpg",
    badge: "當日烘焙", stock: 18, sku: "B07",
    desc: "外脆內軟，配湯或芝士最佳。", points: ["外脆", "當日", "配餐"]
  },

  sparkling: {
    id: "sparkling", name: "氣泡水", pack: "500ml／瓶", price: 10, was: 0,
    category: "飲品", cat: "drinks", unit: "500ml／瓶", image: "images/sparkling.jpg",
    badge: "", stock: 70, sku: "R06",
    desc: "清爽無糖，日常補水選擇。", points: ["無糖", "氣泡", "即飲"]
  },
  soymilk: {
    id: "soymilk", name: "原味豆奶", pack: "1L／盒", price: 18, was: 0,
    category: "飲品", cat: "drinks", unit: "1L／盒", image: "images/soymilk.jpg",
    badge: "", stock: 40, sku: "R07",
    desc: "植物蛋白，可熱飲或冰鎮。", points: ["植物奶", "早餐", "無乳糖"]
  },
  applejuice: {
    id: "applejuice", name: "蘋果汁", pack: "1L／瓶", price: 26, was: 0,
    category: "飲品", cat: "drinks", unit: "1L／瓶", image: "images/applejuice.jpg",
    badge: "", stock: 30, sku: "R08",
    desc: "清甜果香，適合一家大小。", points: ["果香", "家庭", "冷藏後更佳"]
  },
  milktea: {
    id: "milktea", name: "港式奶茶", pack: "250ml／杯", price: 16, was: 0,
    category: "飲品", cat: "drinks", unit: "250ml／杯", image: "images/milktea.jpg",
    badge: "熱賣", stock: 35, sku: "R09",
    desc: "茶香濃郁，即開即飲。", points: ["茶香", "即飲", "港式"]
  },

  popcorn: {
    id: "popcorn", name: "奶油爆谷", pack: "100g／桶", price: 18, was: 0,
    category: "零食", cat: "snacks", unit: "100g／桶", image: "images/popcorn.jpg",
    badge: "", stock: 40, sku: "N05",
    desc: "香脆奶油味，電影時光必備。", points: ["香脆", "分享", "即食"]
  },
  candy: {
    id: "candy", name: "雜錦糖果", pack: "200g／包", price: 22, was: 0,
    category: "零食", cat: "snacks", unit: "200g／包", image: "images/candy.jpg",
    badge: "", stock: 45, sku: "N06",
    desc: "多種口味，派對小食。", points: ["派對", "分享", "甜食"]
  },
  crackers: {
    id: "crackers", name: "蘇打餅乾", pack: "300g／包", price: 20, was: 0,
    category: "零食", cat: "snacks", unit: "300g／包", image: "images/crackers.jpg",
    badge: "", stock: 38, sku: "N07",
    desc: "鹹香酥脆，配茶配咖啡。", points: ["酥脆", "下午茶", "耐存放"]
  },
  biscuits: {
    id: "biscuits", name: "奶油餅乾", pack: "250g／盒", price: 24, was: 28,
    category: "零食", cat: "snacks", unit: "250g／盒", image: "images/biscuits.jpg",
    badge: "限時優惠", stock: 32, sku: "N08",
    desc: "奶香濃郁，茶點首選。", points: ["奶香", "茶點", "分享"]
  },

  flour: {
    id: "flour", name: "中筋麵粉", pack: "1kg／包", price: 16, was: 0,
    category: "乾貨", cat: "pantry", unit: "1kg／包", image: "images/flour.jpg",
    badge: "", stock: 40, sku: "P05",
    desc: "烘焙與包點通用麵粉。", points: ["烘焙", "耐存放", "家常"]
  },
  sugar: {
    id: "sugar", name: "幼砂糖", pack: "1kg／包", price: 14, was: 0,
    category: "乾貨", cat: "pantry", unit: "1kg／包", image: "images/sugar.jpg",
    badge: "", stock: 50, sku: "P06",
    desc: "煮食烘焙調甜必備。", points: ["調甜", "烘焙", "耐存放"]
  },
  salt: {
    id: "salt", name: "海鹽", pack: "500g／瓶", price: 12, was: 0,
    category: "乾貨", cat: "pantry", unit: "500g／瓶", image: "images/salt.jpg",
    badge: "", stock: 55, sku: "P07",
    desc: "日常煮食調味，顆粒細緻。", points: ["調味", "家常", "耐用"]
  },
  vinegar: {
    id: "vinegar", name: "白米醋", pack: "500ml／瓶", price: 11, was: 0,
    category: "乾貨", cat: "pantry", unit: "500ml／瓶", image: "images/vinegar.jpg",
    badge: "", stock: 42, sku: "P08",
    desc: "涼拌醃漬與中菜調味適用。", points: ["醃漬", "涼拌", "調味"]
  },
  ketchup: {
    id: "ketchup", name: "番茄醬", pack: "340g／瓶", price: 15, was: 0,
    category: "乾貨", cat: "pantry", unit: "340g／瓶", image: "images/ketchup.jpg",
    badge: "", stock: 36, sku: "P09",
    desc: "薯條、肉排與兒童餐常備。", points: ["沾醬", "家常", "酸甜"]
  },
  honey: {
    id: "honey", name: "純蜂蜜", pack: "500g／樽", price: 58, was: 0,
    category: "乾貨", cat: "pantry", unit: "500g／樽", image: "images/honey.jpg",
    badge: "", stock: 20, sku: "P10",
    desc: "天然甜味，可沖水或塗多士。", points: ["天然", "沖飲", "早餐"]
  },
  oatmeal: {
    id: "oatmeal", name: "即食燕麥", pack: "500g／盒", price: 32, was: 0,
    category: "乾貨", cat: "pantry", unit: "500g／盒", image: "images/oatmeal.jpg",
    badge: "", stock: 28, sku: "P11",
    desc: "高纖早餐，加水或奶即可。", points: ["高纖", "早餐", "快捷"]
  },
  beans: {
    id: "beans", name: "紅腰豆", pack: "400g／罐", price: 12, was: 0,
    category: "乾貨", cat: "pantry", unit: "400g／罐", image: "images/beans.jpg",
    badge: "", stock: 34, sku: "P12",
    desc: "即開即用，沙律與燉菜適用。", points: ["罐裝", "蛋白質", "方便"]
  },
  tuna: {
    id: "tuna", name: "吞拿魚罐", pack: "185g／罐", price: 16, was: 0,
    category: "乾貨", cat: "pantry", unit: "185g／罐", image: "images/tuna.jpg",
    badge: "", stock: 40, sku: "P13",
    desc: "沙律、三文治與意粉好拍檔。", points: ["即食", "高蛋白", "耐存放"]
  },

  pizza: {
    id: "pizza", name: "急凍薄餅", pack: "1 件", price: 42, was: 48,
    category: "急凍", cat: "frozen", unit: "1 件", image: "images/pizza.jpg",
    badge: "限時優惠", stock: 22, sku: "F04",
    desc: "焗爐加熱即食，週末電影餐。", points: ["急凍", "方便", "分享"]
  },
  fries: {
    id: "fries", name: "急凍薯條", pack: "750g／包", price: 28, was: 0,
    category: "急凍", cat: "frozen", unit: "750g／包", image: "images/fries.jpg",
    badge: "急凍", stock: 30, sku: "F05",
    desc: "外脆內軟，氣炸或焗爐皆可。", points: ["急凍", "氣炸", "家庭裝"]
  },
  fishfingers: {
    id: "fishfingers", name: "急凍魚柳條", pack: "300g／盒", price: 36, was: 0,
    category: "急凍", cat: "frozen", unit: "300g／盒", image: "images/fishfingers.jpg",
    badge: "急凍", stock: 24, sku: "F06",
    desc: "兒童友善，焗或煎皆宜。", points: ["急凍", "兒童", "快煮"]
  },
  edamame: {
    id: "edamame", name: "急凍枝豆", pack: "400g／包", price: 22, was: 0,
    category: "急凍", cat: "frozen", unit: "400g／包", image: "images/edamame.jpg",
    badge: "急凍", stock: 26, sku: "F07",
    desc: "水煮加鹽即成開胃小食。", points: ["急凍", "開胃", "蛋白質"]
  },

  pork: {
    id: "pork", name: "新鮮豬扒", pack: "約 400g／包", price: 42, was: 0,
    category: "肉類海鮮", cat: "meat", unit: "約 400g／包", image: "images/pork.jpg",
    badge: "冷藏", stock: 20, sku: "M04",
    desc: "煎炸或炆煮皆宜，肉質結實。", points: ["冷藏", "家常", "易煮"]
  },
  beef: {
    id: "beef", name: "牛柳", pack: "約 300g／份", price: 78, was: 88,
    category: "肉類海鮮", cat: "meat", unit: "約 300g／份", image: "images/beef.jpg",
    badge: "限時優惠", stock: 14, sku: "M05",
    desc: "嫩滑多汁，適合快炒或西餐。", points: ["嫩滑", "冷藏", "宴客"]
  },
  tofu: {
    id: "tofu", name: "嫩豆腐", pack: "400g／盒", price: 10, was: 0,
    category: "肉類海鮮", cat: "meat", unit: "400g／盒", image: "images/tofu.jpg",
    badge: "冷藏", stock: 40, sku: "M06",
    desc: "植物蛋白，蒸、煮、湯皆可。", points: ["植物蛋白", "冷藏", "家常"]
  },
  bacon: {
    id: "bacon", name: "煙肉片", pack: "200g／包", price: 32, was: 0,
    category: "肉類海鮮", cat: "meat", unit: "200g／包", image: "images/bacon.jpg",
    badge: "冷藏", stock: 22, sku: "M07",
    desc: "香脆煙燻味，早餐與意粉常用。", points: ["煙燻", "早餐", "冷藏"]
  },
  sausage: {
    id: "sausage", name: "豬肉香腸", pack: "300g／包", price: 28, was: 0,
    category: "肉類海鮮", cat: "meat", unit: "300g／包", image: "images/sausage.jpg",
    badge: "冷藏", stock: 26, sku: "M08",
    desc: "煎烤即食，野餐與早餐適用。", points: ["方便", "煎烤", "冷藏"]
  },
  ham: {
    id: "ham", name: "火腿片", pack: "200g／包", price: 26, was: 0,
    category: "肉類海鮮", cat: "meat", unit: "200g／包", image: "images/ham.jpg",
    badge: "冷藏", stock: 28, sku: "M09",
    desc: "三文治與沙律常用。", points: ["即食", "三文治", "冷藏"]
  },
  crab: {
    id: "crab", name: "急凍蟹鉗", pack: "400g／包", price: 68, was: 0,
    category: "肉類海鮮", cat: "meat", unit: "400g／包", image: "images/crab.jpg",
    badge: "急凍", stock: 12, sku: "M10",
    desc: "肉質鮮甜，蒸煮或焗皆宜。", points: ["急凍", "鮮甜", "宴客"]
  },
  squid: {
    id: "squid", name: "急凍鮮魷", pack: "300g／包", price: 38, was: 0,
    category: "肉類海鮮", cat: "meat", unit: "300g／包", image: "images/squid.jpg",
    badge: "急凍", stock: 18, sku: "M11",
    desc: "爽脆彈牙，炒粉炒菜好選擇。", points: ["急凍", "彈牙", "快炒"]
  },
};

window.LaneMartCategories = [
  { id: "all", name: "全部", href: "products.html" },
  { id: "produce", name: "新鮮蔬果", href: "products.html?cat=produce" },
  { id: "dairy", name: "乳品蛋類", href: "products.html?cat=dairy" },
  { id: "bakery", name: "麵包烘焙", href: "products.html?cat=bakery" },
  { id: "drinks", name: "飲品", href: "products.html?cat=drinks" },
  { id: "snacks", name: "零食", href: "products.html?cat=snacks" },
  { id: "pantry", name: "乾貨調味", href: "products.html?cat=pantry" },
  { id: "frozen", name: "急凍食品", href: "products.html?cat=frozen" },
  { id: "meat", name: "肉類海鮮", href: "products.html?cat=meat" },
  { id: "deals", name: "優惠專區", href: "products.html?deals=1" }
];
