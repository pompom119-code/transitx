const TAIPEI_LOCATION = {
  latitude: 25.033,
  longitude: 121.5654,
};

export const fallbackWeather = {
  temperature: 24,
  condition: "多雲時晴",
  humidity: 65,
  rain: 10,
  suitableText: "適合出門",
};

function getPosition() {
  if (!navigator.geolocation) {
    return Promise.resolve(TAIPEI_LOCATION);
  }

  return new Promise((resolve) => {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        resolve({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });
      },
      () => resolve(TAIPEI_LOCATION),
      {
        enableHighAccuracy: false,
        maximumAge: 1000 * 60 * 15,
        timeout: 5000,
      },
    );
  });
}

function weatherCodeToText(code) {
  if ([0].includes(code)) return "晴朗";
  if ([1, 2].includes(code)) return "多雲時晴";
  if ([3].includes(code)) return "多雲";
  if ([45, 48].includes(code)) return "有霧";
  if ([51, 53, 55, 56, 57].includes(code)) return "毛毛雨";
  if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code)) return "下雨";
  if ([71, 73, 75, 77, 85, 86].includes(code)) return "降雪";
  if ([95, 96, 99].includes(code)) return "雷雨";
  return "多雲時晴";
}

function getSuitableText({ temperature, rain, condition }) {
  if (rain >= 2 || condition.includes("雨")) return "適合室內";
  if (temperature >= 31) return "適合短程";
  if (temperature <= 16) return "注意保暖";
  return "適合出門";
}

export async function fetchCurrentWeather() {
  try {
    const { latitude, longitude } = await getPosition();
    const url = new URL("https://api.open-meteo.com/v1/forecast");
    url.searchParams.set("latitude", latitude);
    url.searchParams.set("longitude", longitude);
    url.searchParams.set("current", "temperature_2m,weather_code,precipitation,relative_humidity_2m");
    url.searchParams.set("timezone", "Asia/Taipei");

    const response = await fetch(url.toString());
    if (!response.ok) throw new Error(`Open-Meteo error: ${response.status}`);

    const data = await response.json();
    const current = data.current || {};
    const temperature = Math.round(Number(current.temperature_2m ?? fallbackWeather.temperature));
    const rain = Math.round(Number(current.precipitation ?? fallbackWeather.rain));
    const humidity = Math.round(Number(current.relative_humidity_2m ?? fallbackWeather.humidity));
    const condition = weatherCodeToText(Number(current.weather_code ?? 2));

    return {
      temperature,
      condition,
      humidity,
      rain,
      suitableText: getSuitableText({ temperature, rain, condition }),
    };
  } catch (error) {
    console.warn("Weather fallback used:", error);
    return fallbackWeather;
  }
}
