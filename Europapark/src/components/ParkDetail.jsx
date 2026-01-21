import React from 'react';
import WeatherBadge from './WeatherBadge';
import TravelCalculator from './TravelCalculator';

export default function ParkDetail({ park, weather, weatherLoading, weatherError, onFetchWeather, onCalculateTravel }) {
  if (!park) return <div className="p-4 text-sm text-slate-500">Wähle einen Park aus der Liste.</div>;

  return (
    <div className="bg-white p-5 rounded-lg shadow space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold">{park.name}</h2>
        <div className="text-sm text-slate-600">Parkgebühr: €{park.parkingFee.toFixed(2)}</div>
      </div>

      {/* Altersgruppen + Empfehlung */}
      <div className="grid gap-3 md:grid-cols-2">
        <div className="p-3 rounded text-slate-800 bg-blue-200">
          <h4 className="font-semibold text-sm mb-1">Altersgruppen</h4>
          <p className="text-sm">{park.ageGroups || '—'}</p>
        </div>
        <div className="p-3 rounded text-slate-800 bg-blue-200">
          <h4 className="font-semibold text-sm mb-1">Empfehlung</h4>
          <p className="text-sm">{park.recommendation || '—'}</p>
        </div>
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        <div>
          <p className="text-sm text-slate-700">Kurzinfo: Größe, Attraktionen und familienfreundliche Angebote findest du hier.</p>

          <div className="mt-3 flex gap-2">
            <a href={park.ticketsUrl} target="_blank" rel="noopener noreferrer" className="px-3 py-2 bg-blue-600 text-white rounded text-sm">Ticketshop</a>
            <button onClick={() => onFetchWeather(park.id, park.lat, park.lon)} className="px-3 py-2 bg-sky-100 text-sky-800 rounded text-sm">Aktuelles Wetter</button>
          </div>

          <div className="mt-3">
            {weatherLoading && <div className="text-sm text-slate-600">Wetter wird geladen…</div>}
            {weatherError && <div className="text-xs text-red-600">{weatherError}</div>}
            {weather && <WeatherBadge w={weather} />}
          </div>
        </div>

        <div>
          <h3 className="font-semibold text-sm mb-2">Reisekosten Rechner</h3>
          <TravelCalculator park={park} onCalculate={onCalculateTravel} />
        </div>
      </div>
    </div>
  );
}