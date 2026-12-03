import { cyprusDay, WEATHER_REFRESH_SECONDS } from "@/lib/guncel";

export type City = {
  id: string;
  name: string;
  lat: number;
  lon: number;
};

export const KKTC_CITIES: City[] = [
  { id: "lefkosa", name: "Lefkoşa", lat: 35.1856, lon: 33.3823 },
  { id: "gazimagusa", name: "Gazimağusa", lat: 35.1264, lon: 33.9355 },
  { id: "girne", name: "Girne", lat: 35.3411, lon: 33.3194 },
  { id: "guzelyurt", name: "Güzelyurt", lat: 35.2006, lon: 32.9937 },
  { id: "iskele", name: "İskele", lat: 35.2913, lon: 33.8936 },
];

export type WeatherData = {
  city: string;
  temp: number;
  feels_like: number | null;
  description: string;
  icon: string;
  humidity: number;
  wind_speed: number;
  forecast: ForecastDay[];
  fetched_at: string;
  valid_at: string;
  source: "openweather" | "met-no";
};

export type ForecastDay = {
  date: string;
  temp_min: number;
  temp_max: number;
  description: string;
  icon: string;
};

type OpenWeatherConditions = {
  dt: number;
  main: { temp: number; feels_like: number; temp_min: number; temp_max: number; humidity: number };
  weather: Array<{ description: string; icon: string }>;
  wind: { speed: number };
};

function fetchForecast(url: string) {
  return fetch(url, {
    next: { revalidate: WEATHER_REFRESH_SECONDS },
    signal: AbortSignal.timeout(8_000),
  });
}

export async function fetchWeather(cityId: string): Promise<WeatherData> {
  const city = KKTC_CITIES.find((c) => c.id === cityId) ?? KKTC_CITIES[0];
  const apiKey = process.env.OPENWEATHER_API_KEY;

  if (apiKey) {
    const weather = await fetchWeatherOpenWeather(city, apiKey).catch(() => null);
    if (weather) return weather;
  }
  return fetchWeatherMetNorway(city);
}

async function fetchWeatherOpenWeather(city: City, apiKey: string): Promise<WeatherData> {
  const query = new URLSearchParams({ lat: String(city.lat), lon: String(city.lon), appid: apiKey, units: "metric", lang: "tr" });
  const [nowResponse, forecastResponse] = await Promise.all([
    fetchForecast(`https://api.openweathermap.org/data/2.5/weather?${query}`),
    fetchForecast(`https://api.openweathermap.org/data/2.5/forecast?${query}&cnt=40`),
  ]);
  if (!nowResponse.ok || !forecastResponse.ok) throw new Error("OpenWeather veri sunmadı");

  const current: OpenWeatherConditions = await nowResponse.json();
  const data: { list: OpenWeatherConditions[] } = await forecastResponse.json();
  const now = Date.now();
  if (!isRecentWeatherTimestamp(current.dt * 1_000, now, 3 * 60)
      || ![current.main.temp, current.main.feels_like, current.main.humidity, current.wind.speed].every(Number.isFinite)
      || !current.weather?.[0]?.description || !current.weather[0].icon) {
    throw new Error("OpenWeather gözlemi güncel değil");
  }
  const today = cyprusDay(new Date(now));

  const forecastMap = new Map<string, ForecastDay>();
  for (const item of data.list) {
    if (![item.dt, item.main?.temp_min, item.main?.temp_max].every(Number.isFinite)
        || !item.weather?.[0]?.description || !item.weather[0].icon) continue;
    const date = cyprusDay(new Date(item.dt * 1_000));
    if (date < today) continue;
    if (!forecastMap.has(date)) {
      forecastMap.set(date, {
        date,
        temp_min: item.main.temp_min,
        temp_max: item.main.temp_max,
        description: item.weather[0].description,
        icon: item.weather[0].icon,
      });
    } else {
      const existing = forecastMap.get(date)!;
      existing.temp_min = Math.min(existing.temp_min, item.main.temp_min);
      existing.temp_max = Math.max(existing.temp_max, item.main.temp_max);
    }
  }

  if (!forecastMap.has(today)) throw new Error("Bugünkü OpenWeather tahmini yok");

  return {
    city: city.name,
    temp: Math.round(current.main.temp),
    feels_like: Math.round(current.main.feels_like),
    description: current.weather[0].description,
    icon: current.weather[0].icon,
    humidity: current.main.humidity,
    wind_speed: Math.round(current.wind.speed * 3.6),
    forecast: Array.from(forecastMap.values()).slice(0, 5),
    fetched_at: new Date(current.dt * 1_000).toISOString(),
    valid_at: new Date(current.dt * 1_000).toISOString(),
    source: "openweather",
  };
}

const MET_REVALIDATE_SECONDS = 4 * 60 * 60;

export type MetForecast = {
  properties?: {
    meta?: { updated_at?: string };
    timeseries?: Array<{
      time: string;
      data: {
        instant: { details: { air_temperature: number; relative_humidity: number; wind_speed: number } };
        next_1_hours?: { summary?: { symbol_code?: string } };
        next_6_hours?: { summary?: { symbol_code?: string } };
        next_12_hours?: { summary?: { symbol_code?: string } };
      };
    }>;
  };
};

function isRecentWeatherTimestamp(at: number, now: number, minutes: number, futureMinutes = 0) {
  return Number.isFinite(at) && at <= now + futureMinutes * 60_000 && at >= now - minutes * 60_000;
}

function metCondition(code = "") {
  if (code.includes("thunder")) return { description: "Gök gürültülü sağanak", icon: "11d", priority: 6 };
  if (code.includes("snow") || code.includes("sleet")) return { description: "Kar veya karla karışık yağmur", icon: "13d", priority: 5 };
  if (code.includes("rain")) return { description: code.includes("showers") ? "Sağanak yağış" : "Yağmur", icon: "09d", priority: 4 };
  if (code.includes("fog")) return { description: "Sisli", icon: "50d", priority: 3 };
  if (code.startsWith("cloudy")) return { description: "Kapalı", icon: "04d", priority: 2 };
  if (code.startsWith("partlycloudy") || code.startsWith("fair")) return { description: "Parçalı bulutlu", icon: "02d", priority: 1 };
  if (code.startsWith("clearsky")) return { description: "Açık", icon: "01d", priority: 0 };
  return { description: "Hava olayı belirtilmedi", icon: "03d", priority: -1 };
}

export function parseMetForecast(city: City, report: MetForecast, at = new Date()): WeatherData {
  const now = at.getTime();
  const update = Date.parse(report?.properties?.meta?.updated_at ?? "");
  if (!isRecentWeatherTimestamp(update, now, 14 * 60, 5)) {
    throw new Error("MET Norway tahmin yayını güncel değil");
  }

  const steps = (report.properties?.timeseries ?? []).flatMap((step) => {
    const timestamp = Date.parse(step?.time ?? "");
    const values = step?.data?.instant?.details;
    if (!Number.isFinite(timestamp) || !values
        || ![values.air_temperature, values.relative_humidity, values.wind_speed].every(Number.isFinite)) return [];
    const summary = (
      step.data.next_1_hours?.summary ??
      step.data.next_6_hours?.summary ??
      step.data.next_12_hours?.summary
    );
    return [{
      timestamp,
      date: cyprusDay(new Date(timestamp)),
      values,
      condition: metCondition(summary?.symbol_code),
    }];
  }).sort((a, b) => a.timestamp - b.timestamp);

  const today = cyprusDay(at);
  const nearNow = steps.filter((step) =>
    step.date === today && isRecentWeatherTimestamp(step.timestamp, now, 70, 65)
  );
  const closest = nearNow.filter((step) => step.timestamp <= now).at(-1) ?? nearNow[0];
  if (!closest) throw new Error("Bugün için geçerli saatlik model tahmini yok");

  const forecast = new Map<string, ForecastDay & { priority: number }>();
  for (const step of steps) {
    if (step.date < today) continue;
    const temp = Math.round(step.values.air_temperature);
    const day = forecast.get(step.date);
    const { description, icon, priority } = step.condition;
    if (!day) {
      forecast.set(step.date, { date: step.date, temp_min: temp, temp_max: temp, description, icon, priority });
    } else {
      day.temp_min = Math.min(day.temp_min, temp);
      day.temp_max = Math.max(day.temp_max, temp);
      if (priority > day.priority) Object.assign(day, { description, icon, priority });
    }
  }

  return {
    city: city.name,
    temp: Math.round(closest.values.air_temperature),
    feels_like: null,
    description: closest.condition.description,
    icon: closest.condition.icon,
    humidity: Math.round(closest.values.relative_humidity),
    wind_speed: Math.round(closest.values.wind_speed * 3.6),
    forecast: Array.from(forecast.values(), ({ date, temp_min, temp_max, description, icon }) =>
      ({ date, temp_min, temp_max, description, icon })).slice(0, 5),
    fetched_at: new Date(update).toISOString(),
    valid_at: new Date(closest.timestamp).toISOString(),
    source: "met-no",
  };
}

async function fetchWeatherMetNorway(city: City): Promise<WeatherData> {
  const query = new URLSearchParams({ lat: city.lat.toFixed(4), lon: city.lon.toFixed(4) });
  const response = await fetch(`https://api.met.no/weatherapi/locationforecast/2.0/compact?${query}`, {
    headers: { "User-Agent": "Ugavole/1.0 https://ugavole.com/iletisim", Accept: "application/json" },
    next: { revalidate: MET_REVALIDATE_SECONDS },
    signal: AbortSignal.timeout(8_000),
  });
  if (!response.ok) throw new Error(`MET Norway yanıtı: ${response.status}`);
  if (response.status === 203) console.warn("MET Norway hava tahmini API sürümü kullanımdan kaldırılıyor");
  return parseMetForecast(city, await response.json());
}
