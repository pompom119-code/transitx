const GEMINI_MODEL = "gemini-2.5-flash-lite";
const GEMINI_ENDPOINT = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent`;
const MIN_REQUEST_INTERVAL = 7000;
const MAX_RETRIES = 2;

let lastRequestAt = 0;
let inFlightPromise = null;

export class GeminiError extends Error {
  constructor(message, code = "GEMINI_ERROR") {
    super(message);
    this.name = "GeminiError";
    this.code = code;
  }
}

export async function generateTravelPlan(profile) {
  if (inFlightPromise) return inFlightPromise;

  inFlightPromise = requestWithFallback(profile).finally(() => {
    inFlightPromise = null;
  });

  return inFlightPromise;
}

async function requestWithFallback(profile) {
  try {
    return await requestGeminiWithRetry(profile);
  } catch (error) {
    if (error.code !== "INVALID_KEY" && error.code !== "MISSING_KEY") {
      return getFallbackTravelPlan(profile, error.message);
    }
    throw error;
  }
}

async function requestGeminiWithRetry(profile) {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

  if (!apiKey) {
    throw new GeminiError("找不到 VITE_GEMINI_API_KEY，請確認 .env 已填入 Gemini API Key。", "MISSING_KEY");
  }

  const now = Date.now();
  const waitMs = Math.max(0, MIN_REQUEST_INTERVAL - (now - lastRequestAt));
  if (waitMs > 0) await sleep(waitMs);

  let lastError;
  for (let attempt = 0; attempt <= MAX_RETRIES; attempt += 1) {
    try {
      lastRequestAt = Date.now();
      const response = await fetch(`${GEMINI_ENDPOINT}?key=${apiKey}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          generationConfig: {
            temperature: 0.72,
            topP: 0.9,
            maxOutputTokens: 1800,
            responseMimeType: "application/json",
          },
          contents: [{ parts: [{ text: buildPrompt(profile) }] }],
        }),
      });

      if (response.status === 429) {
        const retryAfter = getRetryDelay(response);
        lastError = new GeminiError("Gemini 目前忙碌或配額已滿，已改用 TransitX 備用行程。", "QUOTA_EXHAUSTED");
        if (attempt < MAX_RETRIES) {
          await sleep(retryAfter || 1200 * (attempt + 1));
          continue;
        }
        throw lastError;
      }

      if (!response.ok) {
        const details = await response.text();
        if (response.status === 400 && details.includes("API_KEY_INVALID")) {
          throw new GeminiError("Gemini API Key 無效，請確認 .env 裡的 VITE_GEMINI_API_KEY 是否完整複製。", "INVALID_KEY");
        }
        throw new GeminiError(`Gemini API 回應失敗：${response.status}`, response.status === 404 ? "MODEL_NOT_FOUND" : "API_ERROR");
      }

      const data = await response.json();
      const text = data?.candidates?.[0]?.content?.parts?.map((part) => part.text).join("") || "";
      if (!text.trim()) {
        throw new GeminiError("Gemini 沒有回傳行程內容。", "EMPTY_RESPONSE");
      }

      return normalizePlan(parseJson(text), profile);
    } catch (error) {
      lastError = error instanceof GeminiError ? error : new GeminiError("網路連線失敗，已改用 TransitX 備用行程。", "NETWORK_ERROR");
      if (lastError.code === "INVALID_KEY" || lastError.code === "MISSING_KEY") throw lastError;
      if (attempt < MAX_RETRIES) await sleep(900 * (attempt + 1));
    }
  }

  throw lastError;
}

export function getFallbackTravelPlan(profile, note = "") {
  const start = profile.startTime && profile.startTime !== "現在" ? profile.startTime : "18:30";
  const wantsFood = profile.needs?.includes("美食");
  const wantsNight = profile.needs?.includes("夜景") || profile.needs?.includes("拍照");
  const easy = profile.needs?.includes("不想走太多") || profile.needs?.includes("捷運方便");

  return {
    title: `${profile.location || "目前位置"} → ${wantsNight ? "大稻埕河岸夜散步" : "中山赤峰街慢走"}`,
    subtitle: note ? `備用行程 · ${note}` : "備用行程 · 深夜城市漫遊",
    items: [
      {
        time: start,
        place: profile.location || "板橋車站附近",
        reason: "先從熟悉的位置出發，讓路線保持簡單，不把今晚排得太滿。",
        transport: "捷運約 25 分鐘",
        food: "出發前可以先買一杯熱飲或便利商店咖啡。",
        duration: "25 分鐘",
        moodTag: "出發",
      },
      {
        time: "19:10",
        place: wantsNight ? "大稻埕河岸" : "赤峰街巷弄",
        reason: wantsNight ? "河岸視野開闊，雨後燈光會很適合拍照與放空。" : "街區不大、節奏舒服，適合慢慢散步。",
        transport: easy ? "捷運 + 步行約 8 分鐘" : "捷運或 YouBike 皆可",
        food: wantsFood ? "迪化街甜點小店或寧夏夜市小吃。" : "附近咖啡廳或手搖飲。",
        duration: "50 分鐘",
        moodTag: wantsNight ? "夜景" : "放鬆",
      },
      {
        time: "20:20",
        place: wantsFood ? "寧夏夜市" : "迪化街夜間散步",
        reason: wantsFood ? "選擇多、預算彈性高，適合不用預約的晚餐。" : "人潮比白天少，老街燈光更有深夜城市感。",
        transport: "步行約 10 分鐘",
        food: wantsFood ? "雞肉飯、蚵仔煎、豆花。" : "茶飲或小點心。",
        duration: "45 分鐘",
        moodTag: wantsFood ? "美食" : "城市漫遊",
      },
      {
        time: "21:20",
        place: "回程",
        reason: "保留體力，不讓行程拖太晚，今晚剛剛好。",
        transport: "捷運約 25 分鐘",
        food: "回程前帶一杯熱茶或咖啡。",
        duration: "25 分鐘",
        moodTag: "收尾",
      },
    ],
  };
}

function buildPrompt(profile) {
  const coordinateText = profile.userLocation
    ? `緯度 ${profile.userLocation.lat.toFixed(6)}，經度 ${profile.userLocation.lng.toFixed(6)}`
    : "使用者沒有提供經緯度";

  return `
你是 TransitX 的 AI 城市節奏規劃師。請用繁體中文，根據使用者條件生成一份台灣城市旅遊行程。

使用者輸入：
- 目前位置或出發地：${profile.location || "未指定"}
- 使用者真實座標：${coordinateText}
- 出發時間：${profile.startTime || "現在"}
- 可玩時間：${profile.hours || "3 小時"}
- 人數：${profile.people || "1 人"}
- 想做的事情 / 偏好：${profile.needs?.join("、") || "隨機"}

請只回傳 JSON，不要 Markdown，不要解釋。格式：
{
  "title": "一句路線標題",
  "subtitle": "一句情緒與限制摘要",
  "items": [
    {
      "time": "18:30",
      "place": "地點或行為",
      "reason": "推薦原因，語氣像精品旅遊 App",
      "transport": "交通方式與時間",
      "food": "美食推薦",
      "duration": "停留時間",
      "moodTag": "短標籤"
    }
  ]
}

規則：
- items 產生 4 到 6 個節點。
- 要有時間軸、景點、推薦原因、交通方式、美食推薦。
- 如果偏好少走路或捷運方便，請避開太遠或轉乘複雜的點。
- 如果偏好美食，至少 2 個節點包含具體美食建議。
- 如果偏好夜景或拍照，安排光線舒服、有城市情緒的地方。
- 地點要合理，以台北、新北可抵達位置為主。
- 不要編造不存在的店名，可用「迪化街甜點小店」這種描述。
`;
}

function parseJson(text) {
  const cleaned = text.trim().replace(/^```json/i, "").replace(/^```/i, "").replace(/```$/i, "").trim();

  try {
    return JSON.parse(cleaned);
  } catch {
    const start = cleaned.indexOf("{");
    const end = cleaned.lastIndexOf("}");
    if (start >= 0 && end > start) return JSON.parse(cleaned.slice(start, end + 1));
    throw new GeminiError("Gemini 回傳格式不是有效 JSON。", "INVALID_JSON");
  }
}

function normalizePlan(plan, profile) {
  const items = Array.isArray(plan.items) ? plan.items.filter(Boolean) : [];
  if (!items.length) throw new GeminiError("Gemini 沒有產生可用的時間軸節點。", "EMPTY_PLAN");

  return {
    title: plan.title || `${profile.location || "目前位置"} 出發的城市路線`,
    subtitle: plan.subtitle || `${profile.needs?.slice(0, 3).join(" / ") || "隨機"} · ${profile.hours || "3 小時"} · ${profile.people || "1 人"}`,
    items: items.slice(0, 6).map((item, index) => ({
      time: item.time || `${18 + index}:00`,
      place: item.place || "城市探索點",
      reason: item.reason || "這一站適合放慢速度，讓今晚有一點城市感。",
      transport: item.transport || "捷運或步行可抵達",
      food: item.food || "附近找一間咖啡或小吃收尾",
      duration: item.duration || "30 分鐘",
      moodTag: item.moodTag || "城市漫遊",
    })),
  };
}

function getRetryDelay(response) {
  const retryAfter = Number(response.headers.get("retry-after"));
  return Number.isFinite(retryAfter) && retryAfter > 0 ? retryAfter * 1000 : 0;
}

function sleep(ms) {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}
