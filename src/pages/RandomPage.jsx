import { useMemo, useState } from "react";
import CardMode from "../components/random/CardMode.jsx";
import ResultSheet from "../components/random/ResultSheet.jsx";

const randomCategories = ["全部", "美食", "地點", "運動", "日常決定"];

const randomCards = [
  { id: "F01", category: "美食", icon: "🍔", title: "漢堡", result: "吃速食" },
  { id: "F02", category: "美食", icon: "🍕", title: "披薩", result: "吃披薩" },
  { id: "F03", category: "美食", icon: "🍜", title: "拉麵碗", result: "吃拉麵" },
  { id: "F04", category: "美食", icon: "🍣", title: "壽司", result: "吃日料" },
  { id: "F05", category: "美食", icon: "🍛", title: "咖哩飯", result: "吃咖哩" },
  { id: "F06", category: "美食", icon: "🥟", title: "水餃", result: "吃水餃" },
  { id: "F07", category: "美食", icon: "🍲", title: "火鍋", result: "吃火鍋" },
  { id: "F08", category: "美食", icon: "🍗", title: "炸雞", result: "吃炸物" },
  { id: "F09", category: "美食", icon: "🍝", title: "義大利麵", result: "西餐" },
  { id: "F10", category: "美食", icon: "🌮", title: "捲餅", result: "異國料理" },
  { id: "F11", category: "美食", icon: "🥪", title: "三明治", result: "輕食" },
  { id: "F12", category: "美食", icon: "🍱", title: "便當", result: "便當" },
  { id: "F13", category: "美食", icon: "🥩", title: "牛排", result: "大餐" },
  { id: "F14", category: "美食", icon: "🍤", title: "炸蝦", result: "海鮮" },
  { id: "F15", category: "美食", icon: "🍙", title: "飯糰", result: "簡單吃" },
  { id: "F16", category: "美食", icon: "🥞", title: "鬆餅", result: "早午餐" },
  { id: "F17", category: "美食", icon: "🍰", title: "蛋糕", result: "甜點" },
  { id: "F18", category: "美食", icon: "🍩", title: "甜甜圈", result: "下午茶" },
  { id: "F19", category: "美食", icon: "🧋", title: "珍奶", result: "飲料" },
  { id: "F20", category: "美食", icon: "🍦", title: "冰淇淋", result: "吃冰" },
  { id: "F21", category: "美食", icon: "🌭", title: "熱狗堡", result: "街頭美食" },
  { id: "F22", category: "美食", icon: "🥓", title: "烤肉", result: "燒烤" },
  { id: "F23", category: "美食", icon: "🥘", title: "鍋燒麵", result: "湯麵" },
  { id: "F24", category: "美食", icon: "🥚", title: "茶葉蛋", result: "超商" },
  { id: "F25", category: "美食", icon: "🎲", title: "驚喜美食", result: "隨機吃" },
  { id: "S01", category: "運動", icon: "🏀", title: "籃球", result: "打籃球" },
  { id: "S02", category: "運動", icon: "🏸", title: "羽球", result: "打羽球" },
  { id: "S03", category: "運動", icon: "⚽", title: "足球", result: "踢足球" },
  { id: "S04", category: "運動", icon: "🏐", title: "排球", result: "打排球" },
  { id: "S05", category: "運動", icon: "🏓", title: "桌球", result: "打桌球" },
  { id: "S06", category: "運動", icon: "🎾", title: "網球", result: "打網球" },
  { id: "S07", category: "運動", icon: "🏃", title: "跑步", result: "慢跑" },
  { id: "S08", category: "運動", icon: "🚴", title: "腳踏車", result: "騎車" },
  { id: "S09", category: "運動", icon: "🛹", title: "滑板", result: "滑板" },
  { id: "S10", category: "運動", icon: "⛸️", title: "直排輪", result: "溜直排輪" },
  { id: "S11", category: "運動", icon: "🏋️", title: "啞鈴", result: "健身" },
  { id: "S12", category: "運動", icon: "🥊", title: "拳擊", result: "拳擊" },
  { id: "S13", category: "運動", icon: "🤸", title: "體操", result: "伸展" },
  { id: "S14", category: "運動", icon: "🧘", title: "蓮花坐", result: "瑜珈" },
  { id: "S15", category: "運動", icon: "🏊", title: "泳鏡", result: "游泳" },
  { id: "S16", category: "運動", icon: "🥏", title: "飛盤", result: "飛盤" },
  { id: "S17", category: "運動", icon: "🏹", title: "弓箭", result: "射箭" },
  { id: "S18", category: "運動", icon: "🎯", title: "飛鏢", result: "飛鏢" },
  { id: "S19", category: "運動", icon: "🧗", title: "攀岩", result: "攀岩" },
  { id: "S20", category: "運動", icon: "🥾", title: "登山", result: "爬山" },
  { id: "S21", category: "運動", icon: "🎳", title: "保齡球", result: "保齡球" },
  { id: "S22", category: "運動", icon: "⛳", title: "高爾夫", result: "高爾夫" },
  { id: "S23", category: "運動", icon: "🏇", title: "騎馬", result: "騎馬" },
  { id: "S24", category: "運動", icon: "🚶", title: "散步", result: "散步" },
  { id: "S25", category: "運動", icon: "🎲", title: "隨機運動", result: "隨機" },
  { id: "P01", category: "地點", icon: "🏖️", title: "海灘", result: "去海邊" },
  { id: "P02", category: "地點", icon: "⛰️", title: "山峰", result: "爬山" },
  { id: "P03", category: "地點", icon: "🌳", title: "公園", result: "公園" },
  { id: "P04", category: "地點", icon: "🛍️", title: "購物袋", result: "百貨公司" },
  { id: "P05", category: "地點", icon: "🎬", title: "電影院", result: "看電影" },
  { id: "P06", category: "地點", icon: "📚", title: "書本", result: "圖書館" },
  { id: "P07", category: "地點", icon: "☕", title: "咖啡杯", result: "咖啡廳" },
  { id: "P08", category: "地點", icon: "🏪", title: "超商", result: "便利商店" },
  { id: "P09", category: "地點", icon: "🎡", title: "摩天輪", result: "遊樂園" },
  { id: "P10", category: "地點", icon: "🏛️", title: "博物館", result: "博物館" },
  { id: "P11", category: "地點", icon: "🎨", title: "畫框", result: "美術館" },
  { id: "P12", category: "地點", icon: "🏟️", title: "體育館", result: "球場" },
  { id: "P13", category: "地點", icon: "🏕️", title: "帳篷", result: "露營" },
  { id: "P14", category: "地點", icon: "🌉", title: "橋梁", result: "河濱" },
  { id: "P15", category: "地點", icon: "🚉", title: "火車站", result: "車站亂晃" },
  { id: "P16", category: "地點", icon: "🛕", title: "廟宇", result: "拜拜" },
  { id: "P17", category: "地點", icon: "🌃", title: "夜景", result: "夜景景點" },
  { id: "P18", category: "地點", icon: "🏞️", title: "湖泊", result: "湖邊" },
  { id: "P19", category: "地點", icon: "🎤", title: "麥克風", result: "KTV" },
  { id: "P20", category: "地點", icon: "🧋", title: "飲料店", result: "買飲料" },
  { id: "P21", category: "地點", icon: "🍜", title: "美食街", result: "吃東西" },
  { id: "P22", category: "地點", icon: "📷", title: "相機", result: "攝影景點" },
  { id: "P23", category: "地點", icon: "🏫", title: "校園", result: "學校走走" },
  { id: "P24", category: "地點", icon: "🏠", title: "在附近", result: "住家附近" },
  { id: "P25", category: "地點", icon: "🎲", title: "隨機地點", result: "隨機" },
  { id: "D01", category: "日常決定", icon: "🏠", title: "房子", result: "待在家" },
  { id: "D02", category: "日常決定", icon: "🚪", title: "開門", result: "出門" },
  { id: "D03", category: "日常決定", icon: "📱", title: "手機", result: "滑手機" },
  { id: "D04", category: "日常決定", icon: "📖", title: "書本", result: "讀書" },
  { id: "D05", category: "日常決定", icon: "💻", title: "電腦", result: "寫程式" },
  { id: "D06", category: "日常決定", icon: "🎬", title: "播放鍵", result: "追劇" },
  { id: "D07", category: "日常決定", icon: "🎮", title: "手把", result: "打遊戲" },
  { id: "D08", category: "日常決定", icon: "🎵", title: "音符", result: "聽音樂" },
  { id: "D09", category: "日常決定", icon: "🧹", title: "掃把", result: "整理房間" },
  { id: "D10", category: "日常決定", icon: "👕", title: "衣架", result: "洗衣服" },
  { id: "D11", category: "日常決定", icon: "🛏️", title: "床", result: "睡覺" },
  { id: "D12", category: "日常決定", icon: "📸", title: "相機", result: "拍照" },
  { id: "D13", category: "日常決定", icon: "✍️", title: "鉛筆", result: "寫作業" },
  { id: "D14", category: "日常決定", icon: "🎨", title: "畫筆", result: "畫畫" },
  { id: "D15", category: "日常決定", icon: "📞", title: "電話", result: "找朋友" },
  { id: "D16", category: "日常決定", icon: "🚶", title: "散步人", result: "散步" },
  { id: "D17", category: "日常決定", icon: "☕", title: "咖啡", result: "休息" },
  { id: "D18", category: "日常決定", icon: "🛒", title: "購物車", result: "買東西" },
  { id: "D19", category: "日常決定", icon: "🎁", title: "禮物", result: "做點新鮮事" },
  { id: "D20", category: "日常決定", icon: "📺", title: "電視", result: "看影片" },
  { id: "D21", category: "日常決定", icon: "🧠", title: "大腦", result: "學新技能" },
  { id: "D22", category: "日常決定", icon: "🎤", title: "麥克風", result: "唱歌" },
  { id: "D23", category: "日常決定", icon: "📅", title: "行事曆", result: "規劃未來" },
  { id: "D24", category: "日常決定", icon: "❌", title: "叉叉", result: "什麼都不做" },
  { id: "D25", category: "日常決定", icon: "🎲", title: "隨機決定", result: "交給命運" },
];

export default function RandomPage({ category, setCategory, addPlanItem, onRandomDraw, notify }) {
  const [result, setResult] = useState(null);
  const [lastPicker, setLastPicker] = useState(null);

  const activeCategory = randomCategories.includes(category) ? category : "全部";
  const selectedIndex = randomCategories.indexOf(activeCategory);

  const pool = useMemo(
    () => (activeCategory === "全部" ? randomCards : randomCards.filter((card) => card.category === activeCategory)),
    [activeCategory],
  );

  function drawRandomCard() {
    return pool[Math.floor(Math.random() * pool.length)];
  }

  function handleCardClick() {
    const card = drawRandomCard();
    setResult(null);
    setLastPicker(() => handleCardClick);
    window.setTimeout(() => {
      setResult(card);
      Promise.resolve(onRandomDraw?.(card)).catch((error) => notify?.(error.message));
    }, 620);
  }

  function addCurrentPlan() {
    if (!result) return;
    addPlanItem(result.result);
    notify("已加入今日計畫。");
    setResult(null);
  }

  return (
    <section className="page c-random-page">
      <div className="decision-universe-bg pointer-events-none absolute inset-0" />

      <div className="random-layout">
        <aside className="random-sidebar">
          <header className="relative">
            <p className="c-kicker">DECISION UNIVERSE</p>
            <h1>今晚交給運氣</h1>
            <p>不知道幹嘛？讓城市替你做一個決定。</p>
          </header>

          <div className="wheel-selector random-category-wheel" style={{ "--active-index": selectedIndex }}>
            <div className="hint-pop">SELECT VIBE</div>
            <div className="radio-input">
              {randomCategories.map((item, index) => (
                <span className="wheel-option" key={item}>
                  <input id={`random-category-${index}`} checked={selectedIndex === index} readOnly type="radio" />
                  <label
                    className="wheel-label"
                    htmlFor={`random-category-${index}`}
                    onClick={() => setCategory(item)}
                    style={{ "--angle": `${(index - selectedIndex) * 18}deg` }}
                  >
                    <span className="num">{String(index + 1).padStart(2, "0")}</span>
                    <span className="label">{item}</span>
                  </label>
                </span>
              ))}
              <div className="glass-overlay" />
            </div>
          </div>
        </aside>

        <div className="random-main">
          <CardMode onPick={handleCardClick} />
        </div>
      </div>

      <ResultSheet
        result={result}
        onAgain={() => (lastPicker ? lastPicker() : handleCardClick())}
        onAdd={addCurrentPlan}
        onClose={() => setResult(null)}
      />
    </section>
  );
}
