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
  notice: "機票已訂：2 人，台中來回，4/8（四）–4/14（三）。住宿候選價格是按舊日期 4/21–4/23 查的，要用新日期重查。",
  start: "2027-04-08", // YYYY-MM-DD
  end: "2027-04-14",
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
    ashibinaa: { name: "Ashibinaa Outlet",         q: "沖縄アウトレットモール あしびなー", lat: 26.1690, lng: 127.6620, type: "shop" },
    fontana:   { name: "Fontana Gelato",           q: "Fontana Gelato 国際通り",       lat: 26.2148, lng: 127.6872, type: "food" },
    hanasho:   { name: "花商 花生豆腐專門店",      q: "花商 ジーマーミ豆腐 新天地市場通り", lat: 26.2128, lng: 127.6893, type: "food" },
    shioya:    { name: "鹽屋 國際通店",            q: "塩屋 国際通り店",               lat: 26.2170, lng: 127.6905, type: "food" },
    petalunaN: { name: "Petaluna 新都心本店",      q: "ペタルーナ 新都心本店",         lat: 26.2235, lng: 127.6975, type: "shop" },
    petalunaC: { name: "Petaluna 北谷 Sunset 店",  q: "ペタルーナ 北谷サンセット店",   lat: 26.3150, lng: 127.7555, type: "shop" },
    kapuka:    { name: "WaGyu Café KAPUKA",        q: "WaGyu-Cafe KAPUKA 北谷",        lat: 26.3205, lng: 127.7535, type: "food" },
    fluffy:    { name: "Fluffy Coconut（馬拉薩達）", q: "Fluffy Coconut マラサダ 沖縄市", lat: 26.3340, lng: 127.8030, type: "food" },
    fumichan:  { name: "お食事処 文ちゃん",        q: "お食事処 文ちゃん 古宇利島",    lat: 26.6972, lng: 128.0203, type: "food" },
    misato:    { name: "首里茶房 美里うどぅん",    q: "首里茶房 美里うどぅん",         lat: 26.2196, lng: 127.7196, type: "food" },
    shikinaen: { name: "識名園",                   q: "識名園",                       lat: 26.2036, lng: 127.7130, type: "spot" },
    shuri:     { name: "首里城公園",               q: "首里城公園",                   lat: 26.2170, lng: 127.7195, type: "spot" },
    dearokinawa:{ name: "DEAR OKINAWA（機場陶器選物店）", q: "DEAR OKINAWA 那覇空港",   lat: 26.2066, lng: 127.6500, type: "shop" },
    sanai:     { name: "San-A 那霸 Main Place",    q: "サンエー那覇メインプレイス",    lat: 26.2227, lng: 127.6970, type: "shop" },
    ryukyumura:{ name: "琉球村",                   q: "琉球村 恩納村",                 lat: 26.4277, lng: 127.7736, type: "spot" }
  },

  // ---------- 每日行程 ----------
  days: [
    {
      title: "抵達・國際通甜點散步",
      area: "那霸",
      stay: "那霸市區（1 晚）",
      items: [
        { time: "下午", name: "抵達那霸機場", place: "oka", type: "move", note: "入境、領行李" },
        { time: "16:30", name: "DEAR OKINAWA 逛陶器", place: "dearokinawa", type: "shop", note: "連結航廈 2 樓 YUINICHI St.，在 Cocokara Fine 和黑船之間；7:00–20:30，不定休；可刷卡、PayPay" },
        { time: "16:50", name: "mille mele 那霸機場店 買蘋果派", place: "oka", type: "food", note: "主打「世界第一蘋果派」；網路上查不到這間店在機場哪一區，到現場再看樓層介紹" },
        { time: "17:20", name: "搭接駁車去取車", place: "oka", type: "move", note: "ORIX 那霸機場店，預約 18:00。超過預約時間 1 小時沒聯絡會被取消，會晚到要先聯絡店家" },
        { time: "18:50", name: "飯店 check-in、停好車，接下來都用走的", type: "stay", note: "選有停車場的飯店" },
        { time: "19:20", name: "牧志公設市場 海鮮晚餐", place: "makishi", type: "food", note: "1 樓買海鮮，2 樓代客料理；店家打烊時間要確認" },
        { time: "20:30", name: "Fontana Gelato 山苦瓜冰淇淋", place: "fontana", type: "food", note: "10:30–21:30；山苦瓜口味可能是季節限定，要先確認" },
        { time: "20:45", name: "花商 花生豆腐（選配）", place: "hanasho", type: "food", note: "新天地市場通；營業時間要確認，這時可能已經打烊" },
        { time: "20:55", name: "鹽屋 雪鹽冰淇淋", place: "shioya", type: "food", note: "櫃台有各種鹽可以自己加；國際通入口的雪塩さんど也有賣" },
        { time: "21:10", name: "國際通 散步逛街", place: "kokusai", type: "shop" }
      ]
    },
    {
      title: "識名園・首里午餐・南部海景",
      area: "那霸 → 南部 → 北谷",
      stay: "北谷（3 晚）",
      items: [
        { time: "09:00", name: "那霸退房 → San-A 那霸 Main Place 超市：鹽昆布、萬用調味料", place: "sanai", type: "shop", note: "9:00–22:00，1 樓食品館開到 23:00，有沖繩特產區" },
        { time: "09:30", name: "Petaluna 新都心本店買精油", place: "petalunaN", type: "shop", note: "就在 San-A 旁；營業時間要確認，如果 10:00 才開就和 San-A 對調" },
        { time: "10:05", name: "識名園", place: "shikinaen", type: "spot", note: "琉球王家庭園，世界遺產；從新都心開車約 20 分鐘，逛約 1 小時；週三公休；開放時間、門票、停車待確認" },
        { time: "11:15", name: "⭐ 首里茶房 美里うどぅん 午餐", place: "misato", type: "food", note: "從識名園開車約 10–15 分鐘；11:00 開門，週五有營業；人氣第一是美里御殿沖繩麵，也有海葡萄丼；午餐大約 ¥1,000" },
        { time: "13:00", name: "齋場御嶽", place: "sefa", type: "spot", note: "從首里開車約 45 分鐘；世界遺產，森林與巨岩，步道約 1 小時" },
        { time: "14:10", name: "知念岬公園看海", place: "chinen", type: "spot" },
        { time: "14:45", name: "濱邊的茶屋 海景下午茶（選配）", place: "hamabe", type: "food", note: "熱門，可能需候位" },
        { time: "15:30", name: "新原海灘 玩水・玻璃船", place: "mibaru", type: "spot" },
        { time: "17:15", name: "Petaluna 北谷 Sunset 店：天然精油調香水", place: "petalunaC", type: "shop", note: "新原到北谷約 1 小時；30–45 分鐘，¥3,850；要確認需不需要預約" },
        { time: "18:00", name: "北谷美國村、日落海灘看夕陽", place: "american", type: "shop", note: "日落約 18:50" },
        { time: "19:00", name: "WaGyu Café KAPUKA 和牛晚餐", place: "kapuka", type: "food", note: "美浜 Makai Resort 北谷 1 樓，看得到海；9:00–22:00；人多，建議打電話訂位；可刷卡" }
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
        { time: "16:45", name: "Fluffy Coconut 馬拉薩達", place: "fluffy", type: "food", note: "在胡屋（沖繩市），從濱比嘉島回程順路，到 AEON 大約 10 分鐘；有砂糖、香草鮮奶油、起司奶油口味；可用 PayPay；開門時常排隊，下午可能賣完，營業時間和地址要先確認" },
        { time: "18:00", name: "AEON MALL Rycom 逛街、UNIQLO、晚餐", place: "aeon", type: "shop", note: "商場內有 UNIQLO（ユニクロ），樓層和營業時間出發前確認；先逛 UNIQLO 再吃晚餐；UNIQLO 要買：輕羽絨外套、無袖洋裝" }
      ]
    },
    {
      title: "西海岸・BANTA CAFE 夕陽",
      area: "讀谷・恩納",
      stay: "北谷",
      items: [
        { time: "09:00", name: "真榮田岬・青之洞窟浮潛（選配）", place: "bluecave", type: "spot", note: "需預約，視海況；不浮潛可看海" },
        { time: "11:00", name: "琉球村：古民家、太鼓舞表演、午餐", place: "ryukyumura", type: "spot", note: "9:30–17:00（16:00 前要入園），離青之洞窟大約 5 分鐘" },
        { time: "15:00", name: "殘波岬 燈塔與斷崖", place: "zanpa", type: "spot", note: "開車到 BANTA 大約 10 分鐘" },
        { time: "17:30", name: "⭐ BANTA CAFE 看夕陽", place: "banta", type: "food", note: "4/11 是週日，人多、週末 8:00 開門；日落約 18:50；最後點餐為日落時間" },
        { time: "19:30", name: "OLU Grill 鐵板燒晚餐（選配）", place: "banta", type: "food", note: "在 BANTA CAFE 旁，可網路預約" }
      ]
    },
    {
      title: "美麗海・瀨底島夕陽",
      area: "本部半島",
      stay: "本部（2 晚）",
      items: [
        { time: "08:30", name: "北谷退房，走高速道路北上", type: "move", note: "約 1 小時 30 分" },
        { time: "10:00", name: "沖繩美麗海水族館", place: "churaumi", type: "spot", note: "先買好票，早點到人比較少" },
        { time: "13:00", name: "備瀨福木林道 散步・午餐", place: "bise", type: "spot", note: "可租腳踏車" },
        { time: "15:30", name: "瀨底大橋・Anchi 海灘拍照", place: "sesokobr", type: "spot", note: "車停橋頭停車場；海流快，不游泳" },
        { time: "17:00", name: "入住，瀨底海灘看夕陽", place: "sesoko", type: "spot", note: "有防水母網；4/12 是否已開放游泳要確認" }
      ]
    },
    {
      title: "古宇利島一整天",
      area: "古宇利島",
      stay: "本部",
      items: [
        { time: "10:00", name: "開車過古宇利大橋", place: "kouri", type: "spot", note: "細節待排（見 spots/north.md）" },
        { time: "11:00", name: "Tinu 海灘・心形岩", place: "tinu", type: "spot", note: "4/13 是小潮：滿潮 10:23、乾潮 17:56（50cm，退得不多），中午岩場不太會露出；這時段反而適合拍「心形岩浮在海上」；穿防滑鞋" },
        { time: "12:30", name: "⭐ お食事処 文ちゃん 午餐", place: "fumichan", type: "food", note: "在高處，看得到大橋；11:00–18:00，週三公休；上菜慢，要留 75 分鐘；有網站標示已關店，出發前一定要打電話確認；4 月吃不到在地海膽，不建議點海膽丼；備案是しらさ食堂或 KOURI SHRIMP（見 spots/north.md）" },
        { time: "14:00", name: "海灘放空、島上咖啡廳", type: "spot" },
        { time: "17:30", name: "回住宿，晚餐", type: "stay" }
      ]
    },
    {
      title: "首里城・返程",
      area: "首里 → 那霸",
      stay: "",
      items: [
        { time: "09:00", name: "本部退房，走高速道路南下", type: "move", note: "約 1 小時 30 分，在那霸 IC 下高速公路" },
        { time: "11:00", name: "首里城公園散步", place: "shuri", type: "spot", note: "和 Outlet 二選一，12:30 前離開" },
        { time: "11:00", name: "或改去 Ashibinaa Outlet 快速採買（選配）", place: "ashibinaa", type: "shop", note: "和首里城公園二選一；離機場近，12:50 前離開" },
        { time: "12:30", name: "午餐（待定）", type: "food", note: "可在 Outlet 提早吃，或還車後在機場吃" },
        { time: "13:10", name: "加油、還車、搭接駁車", place: "oka", type: "move", note: "13:30 前要還到 ORIX 那霸機場店；還車後搭接駁車到機場" },
        { time: "14:45", name: "抵達機場報到", place: "oka", type: "move", note: "機場連結航廈也有塩屋" }
      ]
    }
  ],

  // ---------- 交通 ----------
  flights: [
    { leg: "去程 4/8（四）", airline: "已訂", flight: "", from: "RMQ", to: "OKA", depart: "", arrive: "", price: null },
    { leg: "回程 4/14（三）", airline: "已訂", flight: "", from: "OKA", to: "RMQ", depart: "", arrive: "", price: null }
  ],
  car: {
    company: "ORIX 租車（已預約，到店付款）",
    pickup: "那霸機場店 4/8 18:00",
    dropoff: "那霸機場店 4/14 13:30",
    model: "SA CLASS 小型車，禁菸",
    price: 12312,
    notes: [
      "總價 ¥60,060（含稅），台幣以 1 JPY = 0.205 TWD 估算；含免責險、租車安心優惠制度、機場接送",
      "取車要帶：台灣駕照＋日文譯本（監理站申請）、護照",
      "取車日前 7 日以前取消免費，之後收取消費",
      "預約內容沒有 ETC 卡，要另外向店家確認能不能加租"
    ]
  },
  transportNotes: [
    "車程參考：那霸 → 北谷 40 分、北谷 → 海中道路 50 分、北谷 → BANTA CAFE 30 分、北谷 → 美麗海 1 小時 30 分、瀨底島 → 那霸機場 1 小時 40 分",
    "那霸市區停車費較貴，飯店停車請先確認",
    "沖繩高速道路可省時間，南北移動建議使用"
  ],

  // ---------- 住宿 ----------
  stays: [
    { nights: "4/8（1 晚）", name: "待定", area: "那霸市區", price: null, checkin: "", checkout: "", place: null },
    { nights: "4/9–4/11（3 晚）", name: "待定", area: "北谷（美國村附近）", price: null, checkin: "", checkout: "", place: null },
    { nights: "4/12–4/13（2 晚）", name: "候選（2 人 1 間房、按舊日期 4/21–4/23 查的每晚約價，新日期要重查，見 spots/stays-motobu.md）：ADAN RESORT 風 Fu NT$4,430／Lalamare 古宇利 NT$3,970／Mr.KINJO 本部 NT$3,000／Costa Bella（4 月尚未開放預約）", area: "本部半島", price: null, checkin: "", checkout: "", place: null }
  ],

  // ---------- 預算（2 人粗估，單位為 currency；確定後改成實際數字） ----------
  budget: [
    { item: "機票", planned: 24000, actual: 23064 },
    { item: "住宿", planned: 40000, actual: null },
    { item: "租車・油・ETC", planned: 15000, actual: null },
    { item: "餐飲", planned: 18000, actual: null },
    { item: "門票・活動", planned: 6000, actual: null },
    { item: "購物", planned: 15000, actual: null }
  ],

  // ---------- 行前清單（勾選狀態存在瀏覽器中） ----------
  checklist: [
    { group: "盡早預訂", items: ["住宿：那霸・北谷・本部（Costa Bella 開放 4 月預約後比價）", "美麗海水族館門票", "OLU Grill 晚餐（選配）", "青之洞窟浮潛（選配）", "Petaluna 北谷調香體驗（確認需不需要預約）"] },
    { group: "出發前確認", items: ["Fontana Gelato 山苦瓜口味是否供應", "mille mele 那霸機場店的位置和營業時間", "DEAR OKINAWA 4/8（四） 有沒有開（看 IG）", "花商、鹽屋、Petaluna 的營業時間", "Fluffy Coconut 地址、營業時間、會不會提早賣完", "WaGyu Café KAPUKA 4/9（五）晚餐訂位", "お食事処 文ちゃん 還有沒有營業（打電話確認）", "首里茶房 美里うどぅん 4/9（五）營業時間", "識名園開放時間、門票、停車","琉球村營業時間與門票", "塔可飯（タコライス）：店家待找，找到後再決定排哪一天", "ORIX 能不能加租 ETC 卡"] },
    { group: "證件", items: ["護照（效期 6 個月以上）", "台灣駕照＋日文譯本", "Visit Japan Web 登錄", "旅遊保險"] },
    { group: "隨身物品", items: ["日圓・信用卡", "網卡 / eSIM", "充電器・行動電源・車用充電線", "防曬乳・墨鏡・帽子", "泳衣・拖鞋・浮潛用具", "薄外套"] }
  ],

  tips: [
    "4 月上旬沖繩白天約 21–24°C，可以下水但偏涼，紫外線很強",
    "4/8–4/14 不是日本連假（黃金週 4/29 才開始），人潮比較少；4/10–4/11 是週末，熱門景點早點到",
    "沖繩梅雨季大約 5 月上中旬開始，這趟在梅雨前",
    "日本靠左行駛，市區速限多為 40–50 km/h",
    "小店、市場很多只收現金"
  ]
};
