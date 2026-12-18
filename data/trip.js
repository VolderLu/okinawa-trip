// ============================================================
// 沖繩行程資料：網站所有內容都從這個檔案讀取。
// ⚠️ 此 repo 是公開的：不要寫入訂位代號、訂房編號、護照號碼、電話等個資。
//    敏感資料請放在 private/ 資料夾（不會被上傳）。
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
  places: {
    oka:       { name: "那霸機場",               lat: 26.2060, lng: 127.6469, type: "move" },
    senaga:    { name: "瀨長島 Umikaji Terrace", lat: 26.1755, lng: 127.6413, type: "spot" },
    kokusai:   { name: "國際通",                 lat: 26.2149, lng: 127.6853, type: "shop" },
    makishi:   { name: "第一牧志公設市場",       lat: 26.2140, lng: 127.6900, type: "food" },
    shuri:     { name: "首里城公園",             lat: 26.2170, lng: 127.7195, type: "spot" },
    sefa:      { name: "齋場御嶽",               lat: 26.1730, lng: 127.8260, type: "spot" },
    chinen:    { name: "知念岬公園",             lat: 26.1720, lng: 127.8310, type: "spot" },
    hamabe:    { name: "濱邊的茶屋",             lat: 26.1510, lng: 127.7970, type: "food" },
    mibaru:    { name: "新原海灘",               lat: 26.1430, lng: 127.7920, type: "spot" },
    american:  { name: "北谷美國村・日落海灘",   lat: 26.3160, lng: 127.7571, type: "shop" },
    aeon:      { name: "AEON MALL Rycom",        lat: 26.3130, lng: 127.7960, type: "shop" },
    kaichu:    { name: "海中道路",               lat: 26.3300, lng: 127.9100, type: "spot" },
    nuchimasu: { name: "宮城島 果報崖・製鹽所",  lat: 26.3720, lng: 127.9790, type: "spot" },
    ikei:      { name: "伊計海灘",               lat: 26.3890, lng: 127.9930, type: "spot" },
    zanpa:     { name: "殘波岬",                 lat: 26.4400, lng: 127.7140, type: "spot" },
    bluecave:  { name: "真榮田岬（青之洞窟）",   lat: 26.4430, lng: 127.7720, type: "spot" },
    manzamo:   { name: "萬座毛",                 lat: 26.5050, lng: 127.8505, type: "spot" },
    churaumi:  { name: "沖繩美麗海水族館",       lat: 26.6943, lng: 127.8779, type: "spot" },
    bise:      { name: "備瀨福木林道",           lat: 26.7080, lng: 127.8800, type: "spot" },
    kouri:     { name: "古宇利大橋・古宇利島",   lat: 26.6950, lng: 128.0180, type: "spot" },
    ashibinaa: { name: "Ashibinaa Outlet",       lat: 26.1690, lng: 127.6620, type: "shop" }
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
        { time: "19:00", name: "國際通晚餐、逛街", place: "kokusai", type: "food", note: "第一晚不排太滿" }
      ]
    },
    {
      title: "南部海景・海邊咖啡",
      area: "南部 → 北谷",
      stay: "北谷（2 晚）",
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
      area: "中部",
      stay: "北谷",
      items: [
        { time: "09:30", name: "開車走海中道路", place: "kaichu", type: "move", note: "兩側都是海，路上就是風景" },
        { time: "10:30", name: "宮城島 果報崖・製鹽所", place: "nuchimasu", type: "spot", note: "海景斷崖，雪鹽冰淇淋" },
        { time: "12:30", name: "伊計海灘 玩水、放鬆", place: "ikei", type: "spot", note: "海水很清，需入場費" },
        { time: "17:00", name: "AEON MALL Rycom 逛街、晚餐", place: "aeon", type: "shop" }
      ]
    },
    {
      title: "西海岸斷崖・度假村放空",
      area: "恩納村",
      stay: "恩納村海景度假村（2 晚）",
      items: [
        { time: "09:30", name: "殘波岬 燈塔與斷崖", place: "zanpa", type: "spot" },
        { time: "11:00", name: "真榮田岬・青之洞窟浮潛（選配）", place: "bluecave", type: "spot", note: "需預約，視海況" },
        { time: "15:00", name: "萬座毛", place: "manzamo", type: "spot", note: "象鼻岩" },
        { time: "16:00", name: "入住度假村，泳池・海灘放空", type: "stay", note: "4/29 昭和之日，黃金週開始，車多" }
      ]
    },
    {
      title: "北部・美麗海與古宇利島",
      area: "北部",
      stay: "恩納村",
      items: [
        { time: "08:30", name: "沖繩美麗海水族館", place: "churaumi", type: "spot", note: "黃金週人多，早點到；先買好票" },
        { time: "12:00", name: "本部町午餐：沖繩麵", type: "food" },
        { time: "13:30", name: "備瀨福木林道 散步", place: "bise", type: "spot", note: "可租腳踏車" },
        { time: "15:30", name: "古宇利大橋・古宇利島", place: "kouri", type: "spot", note: "蝦蝦飯、心形岩" },
        { time: "18:30", name: "回度假村晚餐", type: "stay" }
      ]
    },
    {
      title: "首里城・市場美食・購物",
      area: "那霸",
      stay: "那霸市區（1 晚）",
      items: [
        { time: "10:00", name: "度假村早上慢慢來，退房後南下", type: "move", note: "恩納村 → 那霸約 1 小時" },
        { time: "12:00", name: "首里城公園", place: "shuri", type: "spot", note: "正殿持續修復中" },
        { time: "14:00", name: "第一牧志公設市場 海鮮", place: "makishi", type: "food", note: "1 樓買海鮮，2 樓代客料理" },
        { time: "15:30", name: "國際通 逛街、買伴手禮", place: "kokusai", type: "shop" }
      ]
    },
    {
      title: "Outlet 最後採買・返程",
      area: "那霸",
      stay: "",
      items: [
        { time: "10:00", name: "Ashibinaa Outlet 購物", place: "ashibinaa", type: "shop", note: "離機場近，適合最後一天" },
        { time: "13:00", name: "加油、還車、前往機場", place: "oka", type: "move", note: "還車前加滿油；黃金週預留多一點時間" }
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
    "車程參考：那霸 → 北谷 40 分、北谷 → 恩納村 40 分、恩納村 → 美麗海 1 小時",
    "那霸市區停車費較貴，飯店停車請先確認",
    "沖繩高速道路可省時間，北上時建議使用"
  ],

  // ---------- 住宿 ----------
  stays: [
    { nights: "4/26（1 晚）", name: "待定", area: "那霸市區", price: null, checkin: "", checkout: "", place: null },
    { nights: "4/27–4/28（2 晚）", name: "待定", area: "北谷（美國村附近）", price: null, checkin: "", checkout: "", place: null },
    { nights: "4/29–4/30（2 晚）", name: "待定", area: "恩納村海景度假村", price: null, checkin: "", checkout: "", place: null },
    { nights: "5/1（1 晚）", name: "待定", area: "那霸市區", price: null, checkin: "", checkout: "", place: null }
  ],

  // ---------- 預算（2 人粗估，單位為 currency；確定後改成實際數字） ----------
  budget: [
    { item: "機票", planned: 24000, actual: null },
    { item: "住宿", planned: 36000, actual: null },
    { item: "租車・油・ETC", planned: 13000, actual: null },
    { item: "餐飲", planned: 18000, actual: null },
    { item: "門票・活動", planned: 6000, actual: null },
    { item: "購物", planned: 15000, actual: null }
  ],

  // ---------- 行前清單（勾選狀態存在瀏覽器中） ----------
  checklist: [
    { group: "盡早預訂（黃金週）", items: ["租車", "住宿 4 間", "機票", "美麗海水族館門票", "青之洞窟浮潛（選配）"] },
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
