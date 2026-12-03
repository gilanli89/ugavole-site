import type { WeatherData } from "@/lib/api/weather";

export default function WeatherSource({ sources }: { sources: WeatherData["source"][] }) {
  const metNorway = sources.includes("met-no");
  const openWeather = sources.includes("openweather");
  if (!metNorway && !openWeather) return null;

  return (
    <p className="mt-3 text-xs opacity-80">
      Kaynak: {metNorway && <a href="https://www.met.no/en" className="underline underline-offset-2">Norveç Meteoroloji Enstitüsü</a>}
      {metNorway && <> (model tahmini, yerel günlere göre özetlendi; <a href="https://creativecommons.org/licenses/by/4.0/" className="underline underline-offset-2">CC BY 4.0</a>)</>}
      {metNorway && openWeather && " · "}
      {openWeather && <a href="https://openweathermap.org/" className="underline underline-offset-2">OpenWeather</a>}
    </p>
  );
}
