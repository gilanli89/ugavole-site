import type { WeatherData } from "@/lib/api/weather";

export default function WeatherSource({ sources }: { sources: WeatherData["source"][] }) {
  const openMeteo = sources.includes("open-meteo");
  const openWeather = sources.includes("openweather");
  if (!openMeteo && !openWeather) return null;

  return (
    <p className="mt-3 text-xs opacity-80">
      Kaynak: {openMeteo && <a href="https://open-meteo.com/" className="underline underline-offset-2">Open-Meteo</a>}
      {openMeteo && openWeather && " · "}
      {openWeather && <a href="https://openweathermap.org/" className="underline underline-offset-2">OpenWeather</a>}
    </p>
  );
}
