// ============================================================
// 沖繩行程資料：網站所有內容都從這個檔案讀取。
// ⚠️ 此 repo 是公開的：不要寫入訂位代號、訂房編號、護照號碼、電話等個資。
//    敏感資料請放在 private/ 資料夾（不會被上傳）。
// 景點詳細筆記在 spots/*.md
// ============================================================

window.TRIP = {
  title: "沖繩 7 天自駕慢旅",
  subtitle: "看海・放鬆・美食・購物・自然",
  // 有內容時會在首頁顯示提醒橫幅；不需要時改成 "" 即可
  notice: "行程撞到日本黃金週（4/29 起），租車與住宿請盡早預訂。機票、住宿確定後再填入。",
  start: "2027-04-26", // YYYY-MM-DD
  end: "2027-05-02",
  people: 2,
  currency: "TWD",

  // ---------- 地點（行程與地圖共用） ----------
  // type: spot 景點 / food 美食 / shop 購物 / stay 住宿 / move 交通
  // lat/lng 為地圖標示用的約略位置；q 是 Google 地圖導航時搜尋的日文名稱
  places: {
    oka:       { name: "那霸機場",                 q: "那覇空港",                     lat: 26.2060, lng: 127.6469, type: "move" },
    senaga:    { name: "瀨長島 Umikaji Terrace",   q: "瀬長島ウミカジテラス",         lat: 26.1755, lng: 127.6413, type: "spot" },
    kokusai:   { name: "國際通",                   q: "国際通り 那覇",                lat: 26.2149, lng: 127.6853, type: "shop" },
    makishi:   { name: "第一牧志公設市場",         q: "第一牧志公設市場",             lat: 26.2140, lng: 127.6900, type: "food" },
    sefa:      { name: "齋場御嶽",                 q: "斎場御嶽",                     lat: 26.1730, lng: 127.8260, type: "spot" },
    chinen:    { name: "知念岬公園",               q: "知念岬公園",                   lat: 26.1720, lng: 127.8310, type: "spot" },
    hamabe:    { name: "濱邊的茶屋",               q: "浜辺の茶屋 南城市",            lat: 26.1510, lng: 127.7970, type: "food" },
    mibaru:    { name: "新原海灘",                 q: "新原ビーチ",                   lat: 26.1430, lng: 127.7920, type: "spot" },
    american:  { name: "北谷美國村・日落海灘",     q: "美浜アメリカンビレッジ",       lat: 26.3160, lng: 127.7571, type: "shop" },
    aeon:      { name: "AEON MALL Rycom",          q: "イオンモール沖縄ライカム",     lat: 26.3130, lng: 127.7960, type: "shop" },
    ayahashi:  { name: "海之站 AYAHASHI 館",       q: "海の駅あやはし館",             lat: 26.3270, lng: 127.9050, type: "food" },
    yamashita: { name: "Boulangerie Cafe Yamashita", q: "Boulangerie Cafe Yamashita 平安座", lat: 26.3450, lng: 127.9350, type: "food" },
    ikei:      { name: "伊計海灘",                 q: "伊計ビーチ",                   lat: 26.3890, lng: 127.9930, type: "spot" },
    hamahiga:  { name: "濱比嘉島 シルミチュー",    q: "シルミチュー",                 lat: 26.3260, lng: 127.9600, type: "spot" },
    bluecave:  { name: "真榮田岬（青之洞窟）",     q: "真栄田岬",                     lat: 26.4430, lng: 127.7720, type: "spot" },
    zanpa:     { name: "殘波岬",                   q: "残波岬",                       lat: 26.4400, lng: 127.7140, type: "spot" },
    banta:     { name: "BANTA CAFE",               q: "BANTA CAFE by 星野リゾート",   lat: 26.3990, lng: 127.7240, type: "food" },
    churaumi:  { name: "沖繩美麗海水族館",         q: "沖縄美ら海水族館",             lat: 26.6943, lng: 127.8779, type: "spot" },
    bise:      { name: "備瀨福木林道",             q: "備瀬のフクギ並木",             lat: 26.7080, lng: 127.8800, type: "spot" },
    sesokobr:  { name: "瀨底大橋・Anchi 海灘",     q: "アンチ浜",                     lat: 26.6440, lng: 127.8720, type: "spot" },
    sesoko:    { name: "瀨底海灘",                 q: "瀬底ビーチ",                   lat: 26.6490, lng: 127.8550, type: "spot" },
    kouri:     { name: "古宇利大橋",               q: "古宇利大橋",                   lat: 26.6950, lng: 128.0180, type: "spot" },
    tinu:      { name: "Tinu 海灘（心形岩）",      q: "ティーヌ浜",                   lat: 26.7170, lng: 128.0200, type: "spot" },
    ashibinaa: { name: "Ashibinaa Outlet",         q: "沖縄アウトレットモール あしびなー", lat: 26.1690, lng: 127.6620, type: "shop" }
  },

  // ---------- 每日行程 ----------
  days: [
    {
      title: "抵達・瀨長島看夕陽",
      area: "那霸",
      stay: "那霸市區（1 晚）",
      items: [
        { time: "14:00", name: "抵達那霸機場、取車", place: "oka", type: "move", note: "時間依航班調整；租車公司接駁車在機場外" },
        { time: "16:30", name: "瀨長島 Umikaji Terrace 散步、看飛機和夕陽", place: "senaga", type: "spot", note: "白色階梯小店，適合喝飲料放空" },
        { time: "19:00", name: "牧志公設市場 海鮮晚餐", place: "makishi", type: "food", note: "1 樓買海鮮，2 樓代客料理" },
        { time: "20:30", name: "國際通 散步逛街", place: "kokusai", type: "shop" }
      ]
    },
    {
      title: "南部海景・海邊咖啡",
      area: "南部 → 北谷",
      stay: "北谷（3 晚）",
      items: [
        { time: "09:30", name: "齋場御嶽", place: "sefa", type: "spot", note: "世界遺產，森林與巨岩，步道約 1 小時" },
        { time: "11:00", name: "知念岬公園看海", place: "chinen", type: "spot" },
        { time: "12:00", name: "濱邊的茶屋 海景午餐", place: "hamabe", type: "food", note: "熱門，可能需候位" },
        { time: "14:00", name: "新原海灘 玩水・玻璃船", place: "mibaru", type: "spot" },
        { time: "17:30", name: "北谷美國村、日落海灘看夕陽", place: "american", type: "shop", note: "晚餐在美國村" }
      ]
    },
    {
      title: "海中道路・離島兜風",
      area: "中部東海岸",
      stay: "北谷",
      items: [
        { time: "09:30", name: "海之站 AYAHASHI 館", place: "ayahashi", type: "food", note: "海中道路中途休息站，10:00 開門" },
        { time: "10:30", name: "平安座島 Boulangerie Cafe Yamashita", place: "yamashita", type: "food", note: "招牌海鹽紅豆麵包（ぬちあんぱん）" },
        { time: "11:30", name: "伊計海灘 玩水、放鬆", place: "ikei", type: "spot", note: "珊瑚礁海灣，需入場費" },
        { time: "15:00", name: "濱比嘉島 シルミチュー、漁村散步", place: "hamahiga", type: "spot", note: "可去おしゃべりおばあカフェ喝杯飲料" },
        { time: "18:00", name: "AEON MALL Rycom 逛街、晚餐", place: "aeon", type: "shop" }
      ]
    },
    {
      title: "西海岸・BANTA CAFE 夕陽",
      area: "讀谷・恩納",
      stay: "北谷",
      items: [
        { time: "09:00", name: "真榮田岬・青之洞窟浮潛（選配）", place: "bluecave", type: "spot", note: "需預約，視海況；不浮潛可看海" },
        { time: "13:00", name: "殘波岬 燈塔與斷崖", place: "zanpa", type: "spot" },
        { time: "14:30", name: "回北谷休息、泳池放空", type: "stay", note: "4/29 昭和之日，黃金週開始，車多" },
        { time: "17:30", name: "⭐ BANTA CAFE 看夕陽", place: "banta", type: "food", note: "日落約 19:10；最後點餐為日落時間" },
        { time: "19:30", name: "OLU Grill 鐵板燒晚餐（選配）", place: "banta", type: "food", note: "在 BANTA CAFE 旁，可網路預約" }
      ]
    },
    {
      title: "美麗海・瀨底島夕陽",
      area: "本部半島",
      stay: "瀨底島（2 晚）",
      items: [
        { time: "08:30", name: "北谷退房，走高速道路北上", type: "move", note: "約 1 小時 30 分" },
        { time: "10:00", name: "沖繩美麗海水族館", place: "churaumi", type: "spot", note: "黃金週人多，先買好票" },
        { time: "13:00", name: "備瀨福木林道 散步・午餐", place: "bise", type: "spot", note: "可租腳踏車" },
        { time: "15:30", name: "瀨底大橋・Anchi 海灘拍照", place: "sesokobr", type: "spot", note: "車停橋頭停車場；海流快，不游泳" },
        { time: "17:00", name: "入住瀨底島，瀨底海灘看夕陽", place: "sesoko", type: "spot", note: "4 月下旬開放，有防水母網" }
      ]
    },
    {
      title: "古宇利島一整天",
      area: "古宇利島",
      stay: "瀨底島",
      items: [
        { time: "10:00", name: "開車過古宇利大橋", place: "kouri", type: "spot", note: "細節待排（見 spots/north.md）" },
        { time: "11:00", name: "Tinu 海灘・心形岩", place: "tinu", type: "spot", note: "退潮時比較好拍" },
        { time: "12:30", name: "島上午餐：蝦蝦飯", type: "food" },
        { time: "14:00", name: "海灘放空、島上咖啡廳", type: "spot" },
        { time: "17:30", name: "回瀨底島，度假村晚餐", type: "stay" }
      ]
    },
    {
      title: "Outlet 最後採買・返程",
      area: "那霸",
      stay: "",
      items: [
        { time: "09:00", name: "瀨底島退房，走高速道路南下", type: "move", note: "約 1 小時 40 分" },
        { time: "11:00", name: "Ashibinaa Outlet 購物", place: "ashibinaa", type: "shop", note: "離機場近，適合最後一天" },
        { time: "14:00", name: "加油、還車、前往機場", place: "oka", type: "move", note: "時間依回程航班調整；黃金週預留多一點時間" }
      ]
    }
  ],

  // ---------- 交通 ----------
  flights: [
    { leg: "去程 4/26", airline: "待定", flight: "", from: "TPE", to: "OKA", depart: "", arrive: "", price: null },
    { leg: "回程 5/2", airline: "待定", flight: "", from: "OKA", to: "TPE", depart: "", arrive: "", price: null }
  ],
  car: {
    company: "待定",
    pickup: "那霸機場 4/26",
    dropoff: "那霸機場 5/2",
    model: "小型車即可（2 人＋行李）",
    price: null,
    notes: [
      "黃金週車子會被租光，建議現在就訂",
      "需要台灣駕照＋日文譯本（監理站申請）",
      "建議加保免責補償（NOC），並加租 ETC 卡"
    ]
  },
  transportNotes: [
    "車程參考：那霸 → 北谷 40 分、北谷 → 海中道路 50 分、北谷 → BANTA CAFE 30 分、北谷 → 美麗海 1 小時 30 分、瀨底島 → 那霸機場 1 小時 40 分",
    "那霸市區停車費較貴，飯店停車請先確認",
    "沖繩高速道路可省時間，南北移動建議使用"
  ],

  // ---------- 住宿 ----------
  stays: [
    { nights: "4/26（1 晚）", name: "待定", area: "那霸市區", price: null, checkin: "", checkout: "", place: null },
    { nights: "4/27–4/29（3 晚）", name: "待定", area: "北谷（美國村附近）", price: null, checkin: "", checkout: "", place: null },
    { nights: "4/30–5/1（2 晚）", name: "候選：瀨底希爾頓度假村", area: "瀨底島", price: null, checkin: "", checkout: "", place: "sesoko" }
  ],

  // ---------- 預算（2 人粗估，單位為 currency；確定後改成實際數字） ----------
  budget: [
    { item: "機票", planned: 24000, actual: null },
    { item: "住宿", planned: 40000, actual: null },
    { item: "租車・油・ETC", planned: 13000, actual: null },
    { item: "餐飲", planned: 18000, actual: null },
    { item: "門票・活動", planned: 6000, actual: null },
    { item: "購物", planned: 15000, actual: null }
  ],

  // ---------- 行前清單（勾選狀態存在瀏覽器中） ----------
  checklist: [
    { group: "盡早預訂（黃金週）", items: ["租車", "住宿：那霸・北谷・瀨底", "機票", "美麗海水族館門票", "OLU Grill 晚餐（選配）", "青之洞窟浮潛（選配）"] },
    { group: "證件", items: ["護照（效期 6 個月以上）", "台灣駕照＋日文譯本", "Visit Japan Web 登錄", "旅遊保險"] },
    { group: "隨身物品", items: ["日圓・信用卡", "網卡 / eSIM", "充電器・行動電源・車用充電線", "防曬乳・墨鏡・帽子", "泳衣・拖鞋・浮潛用具", "薄外套"] }
  ],

  tips: [
    "4 月底沖繩約 22–27°C，已經可以下水，紫外線很強",
    "4/29 起是日本黃金週：景點早點到，市區容易塞車",
    "5 月中左右進入梅雨季，這趟剛好在梅雨前",
    "日本靠左行駛，市區速限多為 40–50 km/h",
    "小店、市場很多只收現金"
  ]
};
