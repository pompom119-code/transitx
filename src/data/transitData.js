export const searchSuggestions = ["淡水老街", "象山步道", "九份老街", "台北車站", "信義區"];

export const places = [
  {
    name: "淡水老街",
    distance: "12.4 km",
    mood: "適合傍晚慢慢散步",
    reason: "河岸夕陽、老街小吃和海風都很舒服。",
    tone: "from-sky-300 via-blue-500 to-amber-200",
  },
  {
    name: "象山步道",
    distance: "5.8 km",
    mood: "看見台北夜色",
    reason: "短程登山，走到山頂剛好看城市亮起來。",
    tone: "from-emerald-300 via-teal-500 to-slate-700",
  },
  {
    name: "大稻埕",
    distance: "4.2 km",
    mood: "老街與河岸咖啡",
    reason: "迪化街、老屋、咖啡和河岸散步很適合半日遊。",
    tone: "from-orange-300 via-rose-300 to-indigo-500",
  },
  {
    name: "九份老街",
    distance: "31 km",
    mood: "山城燈火很有氣氛",
    reason: "階梯、茶樓、燈籠和夜景，適合慢慢逛。",
    tone: "from-amber-300 via-orange-500 to-slate-700",
  },
  {
    name: "華山文創",
    distance: "2.9 km",
    mood: "展覽與城市草地",
    reason: "展覽、市集和草地，很適合沒有壓力的下午。",
    tone: "from-pink-300 via-blue-300 to-indigo-500",
  },
  {
    name: "北投溫泉",
    distance: "13.6 km",
    mood: "霧氣裡放鬆一下",
    reason: "泡湯、圖書館和溫泉博物館，節奏很慢。",
    tone: "from-cyan-200 via-sky-400 to-blue-600",
  },
];

export const recentTrips = [
  { title: "淡水海邊散步", detail: "捷運淡水站 → 老街小吃 → 河岸看夕陽 → 回程" },
  { title: "台北車站轉乘", detail: "台北車站集合 → 轉乘板南線 → 買咖啡 → 前往信義區" },
];

export const savedTrips = [
  { title: "淡水一日遊", detail: "淡水捷運站、老街午餐、紅毛城、河岸夕陽。" },
  { title: "九份夜景行程", detail: "瑞芳轉車、九份老街、茶樓休息、夜景拍照。" },
  { title: "台北市區散步", detail: "華山文創、大稻埕、迪化街、寧夏夜市。" },
];

export const drawCards = [
  {
    id: "outside",
    category: "日常決定",
    title: "要不要出門",
    description: "讓今天自己決定一下。",
    icon: "door",
    palette: "from-sky-300 via-blue-500 to-indigo-600",
    results: ["出門", "在家休息", "去附近走走", "找朋友出門", "只去買飲料"],
  },
  {
    id: "food",
    category: "美食餐飲",
    title: "要吃什麼",
    description: "交給胃和命運。",
    icon: "food",
    palette: "from-orange-300 via-amber-300 to-rose-400",
    results: ["拉麵", "火鍋", "便當", "壽司", "牛肉麵", "麥當勞", "咖哩飯", "滷肉飯"],
  },
  {
    id: "ball",
    category: "運動休閒",
    title: "要打什麼球",
    description: "動起來，或假裝動起來。",
    icon: "ball",
    palette: "from-emerald-300 via-green-400 to-teal-500",
    results: ["籃球", "羽球", "排球", "桌球", "棒球", "不要打球，去散步"],
  },
  {
    id: "play",
    category: "出去走走",
    title: "去哪裡玩",
    description: "把目的地交給直覺。",
    icon: "pin",
    palette: "from-rose-300 via-pink-400 to-sky-500",
    results: ["淡水", "大稻埕", "信義區", "北投", "九份", "河濱公園"],
  },
  {
    id: "night",
    category: "日常決定",
    title: "晚上做什麼",
    description: "晚上也可以有小小儀式感。",
    icon: "movie",
    palette: "from-violet-300 via-indigo-500 to-slate-700",
    results: ["看電影", "剪影片", "寫程式", "打球", "散步", "聽歌放空"],
  },
  {
    id: "challenge",
    category: "日常決定",
    title: "今日小挑戰",
    description: "讓今天有一點不同。",
    icon: "trophy",
    palette: "from-yellow-300 via-amber-400 to-blue-500",
    results: ["拍一張好看的照片", "走 5000 步", "整理房間", "做 20 分鐘作業", "跟朋友聊天", "不要滑手機 30 分鐘"],
  },
];
