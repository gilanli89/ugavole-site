"use client";

import { useEffect } from "react";
import { MapContainer, TileLayer, CircleMarker, Tooltip, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";

export type GuidePoint = { id: string; name: string; lat: number; lon: number };

function FitCities({ cities }: { cities: GuidePoint[] }) {
  const map = useMap();
  useEffect(() => {
    function fit() {
      map.fitBounds(cities.map(({lat,lon}) => [lat,lon]), {padding: [25, 30], maxZoom: 10});
    }
    fit();
    map.on("resize", fit);
    return () => {map.off("resize", fit);};
  }, [cities, map]);
  return null;
}

export default function HaritaMap({ cities }: { cities: GuidePoint[] }) {
  return (
    <MapContainer center={[35.22,33.45]} zoom={8} scrollWheelZoom={false}
      className="z-0 h-full w-full" aria-label="Bölge merkezleri">
      <FitCities cities={cities} />
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap katkıcıları</a>'
        url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
        maxZoom={19}
        referrerPolicy="strict-origin-when-cross-origin"
      />
      {cities.map(city => (
        <CircleMarker key={city.id} center={[city.lat,city.lon]} radius={8}
          pathOptions={{color:"#191914",weight:2,fillColor:"#F5C518",fillOpacity:1}}
          eventHandlers={{click:()=>{window.location.hash = city.id;}}}>
          <Tooltip direction={city.id === "gazimagusa" || city.id === "lefkosa" ? "bottom" : "top"} permanent offset={[0,city.id === "gazimagusa" || city.id === "lefkosa" ? 9 : -9]}>{city.name}</Tooltip>
        </CircleMarker>
      ))}
    </MapContainer>
  );
}
