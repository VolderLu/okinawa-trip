// ============================================================
// 沖繩行程資料：網站所有內容都從這個檔案讀取。
// ⚠️ 此 repo 是公開的：不要寫入訂位代號、訂房編號、護照號碼、電話等個資。
//    敏感資料請放在 private/ 資料夾（不會被上傳）。
// ============================================================

window.TRIP = {
  title: "沖繩之旅",
  subtitle: "Okinawa Trip Planner",
  // 有內容時會在首頁顯示提醒橫幅；填好真實資料後改成 "" 即可
  notice: "目前是範例行程，提供日期與需求後會替換成你的行程。",
  start: "2027-03-01", // YYYY-MM-DD
  end: "2027-03-04",
  people: 2,
  currency: "TWD",

  // ---------- 地點（行程與地圖共用） ----------
  // type: spot 景點 / food 美食 / shop 購物 / stay 住宿 / move 交通
  places: {
    oka:       { name: "那霸機場",           lat: 26.2060, lng: 127.6469, type: "move" },
    senaga:    { name: "瀨長島 Umikaji Terrace", lat: 26.1755, lng: 127.6413, type: "spot" },
    kokusai:   { name: "國際通",             lat: 26.2149, lng: 127.6853, type: "shop" },
    shuri:     { name: "首里城公園",         lat: 26.2170, lng: 127.7195, type: "spot" },
    american:  { name: "美國村",             lat: 26.3160, lng: 127.7571, type: "shop" },
    aeon:      { name: "AEON MALL Rycom",    lat: 26.3130, lng: 127.7960, type: "shop" },
    bluecave:  { name: "真榮田岬（青之洞窟）", lat: 26.4430, lng: 127.7720, type: "spot" },
    manzamo:   { name: "萬座毛",             lat: 26.5050, lng: 127.8505, type: "spot" },
    churaumi:  { name: "沖繩美麗海水族館",   lat: 26.6943, lng: 127.8779, type: "spot" },
    bise:      { name: "備瀨福木林道",       lat: 26.7080, lng: 127.8800, type: "spot" },
    kouri:     { name: "古宇利大橋・古宇利島", lat: 26.6950, lng: 128.0180, type: "spot" }
  },

  // ---------- 每日行程 ----------
  days: [
    {
      title: "抵達那霸・南部",
      area: "那霸",
      stay: "那霸市區（待定）",
      items: [
        { time: "10:30", name: "抵達那霸機場、取車", place: "oka", type: "move", note: "租車公司接駁車在機場外" },
        { time: "12:00", name: "瀨長島午餐、看海", place: "senaga", type: "food" },
        { time: "15:00", name: "首里城公園", place: "shuri", type: "spot", note: "正殿持續修復中" },
        { time: "18:00", name: "國際通晚餐、逛街", place: "kokusai", type: "shop" }
      ]
    },
    {
      title: "中部海岸",
      area: "中部",
      stay: "恩納村一帶（待定）",
      items: [
        { time: "09:00", name: "真榮田岬・青之洞窟浮潛", place: "bluecave", type: "spot", note: "需預約，視海況" },
        { time: "13:00", name: "萬座毛", place: "manzamo", type: "spot" },
        { time: "16:00", name: "美國村看夕陽", place: "american", type: "shop" },
        { time: "19:00", name: "AEON MALL Rycom", place: "aeon", type: "shop" }
      ]
    },
    {
      title: "北部・美麗海",
      area: "北部",
      stay: "本部町一帶（待定）",
      items: [
        { time: "09:30", name: "沖繩美麗海水族館", place: "churaumi", type: "spot", note: "15:00 黑潮之海餵食秀" },
        { time: "13:00", name: "備瀨福木林道散步", place: "bise", type: "spot" },
        { time: "15:30", name: "古宇利大橋・古宇利島", place: "kouri", type: "spot" }
      ]
    },
    {
      title: "返程",
      area: "那霸",
      stay: "",
      items: [
        { time: "10:00", name: "國際通補買伴手禮", place: "kokusai", type: "shop" },
        { time: "13:00", name: "還車、前往機場", place: "oka", type: "move", note: "還車加滿油" }
      ]
    }
  ],

  // ---------- 交通 ----------
  flights: [
    { leg: "去程", airline: "待定", flight: "", from: "TPE", to: "OKA", depart: "", arrive: "", price: null },
    { leg: "回程", airline: "待定", flight: "", from: "OKA", to: "TPE", depart: "", arrive: "", price: null }
  ],
  car: {
    company: "待定",
    pickup: "那霸機場",
    dropoff: "那霸機場",
    model: "",
    price: null,
    notes: ["需要台灣駕照＋日文譯本（監理站申請）", "建議加保免責補償（NOC）"]
  },
  transportNotes: [
    "那霸市區可搭單軌電車 Yui Rail，可用 Suica 等 IC 卡",
    "北部景點距離遠，自駕最方便；那霸→美麗海約 2 小時"
  ],

  // ---------- 住宿 ----------
  stays: [
    { nights: "Day 1", name: "待定", area: "那霸", price: null, checkin: "15:00", checkout: "11:00", place: null },
    { nights: "Day 2", name: "待定", area: "恩納村", price: null, checkin: "", checkout: "", place: null },
    { nights: "Day 3", name: "待定", area: "本部町", price: null, checkin: "", checkout: "", place: null }
  ],

  // ---------- 預算（範例數字，單位為 currency） ----------
  budget: [
    { item: "機票", planned: 18000, actual: null },
    { item: "住宿", planned: 15000, actual: null },
    { item: "租車・油錢", planned: 6000, actual: null },
    { item: "餐飲", planned: 10000, actual: null },
    { item: "門票・活動", planned: 5000, actual: null },
    { item: "購物", planned: 8000, actual: null }
  ],

  // ---------- 行前清單（勾選狀態存在瀏覽器中） ----------
  checklist: [
    { group: "證件", items: ["護照（效期 6 個月以上）", "駕照＋日文譯本", "Visit Japan Web 登錄"] },
    { group: "預訂", items: ["機票", "住宿", "租車", "旅遊保險", "水族館門票"] },
    { group: "隨身物品", items: ["日圓・信用卡", "網卡 / eSIM", "充電器・行動電源", "防曬・墨鏡", "泳衣・拖鞋"] }
  ],

  tips: [
    "沖繩 3 月均溫約 20°C，帶薄外套",
    "日本靠左行駛，市區速限多為 40–50 km/h",
    "很多小店只收現金"
  ]
};
