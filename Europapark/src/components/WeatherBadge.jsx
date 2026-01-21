import React from 'react';

const map = {
  0: 'klar', 1: 'hauptsächlich klar', 2: 'teilweise wolkig', 3: 'bedeckt',
  45: 'Nebel', 48: 'Nebel (Eis)', 51: 'leichter Nieselregen', 53: 'moderater Nieselregen',
  55: 'starker Nieselregen', 61: 'leichter Regen', 63: 'moderater Regen', 65: 'starker Regen',
  71: 'leichter Schneefall', 73: 'moderater Schneefall', 75: 'starker Schneefall',
  80: 'leichter Schauer', 81: 'mäßiger Schauer', 82: 'starker Schauer',
};

export default function WeatherBadge({ w }) {
  if (!w) return null;
  return (
    <div className="text-sm text-slate-700">
      <div>Aktuell: <strong>{w.temperature}°C</strong> — {map[w.weathercode] || 'unbekannt'}</div>
      <div className="text-xs text-slate-500">Wind: {w.windspeed} km/h • Richtung: {Math.round(w.winddirection)}°</div>
    </div>
  );
}