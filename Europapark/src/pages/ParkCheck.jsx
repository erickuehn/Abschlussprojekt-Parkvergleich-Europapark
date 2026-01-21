import React from 'react';
import useParks from '../hooks/useParks';
import useWeather from '../hooks/useWeather';
import ParkList from '../components/ParkList';
import ParkDetail from '../components/ParkDetail';

// Hinweis: Geokodierung per Nominatim und Routing per OSRM (öffentliche Demo‑Endpoints).

export default function ParkCheck() {
  // replace previous state logic with hook
  const { parks, selectedId, selectedPark, selectPark, toggleFavorite, updateParkingFee } = useParks();
  const { data: weatherData, loading: weatherLoading, error: weatherError, fetchWeather } = useWeather();

  // travel calculation (reuse previous route logic if needed) — minimal implementation: show toast-like console result
  const handleCalculateTravel = async ({ location, consumption, fuelPrice, roundtrip, park }) => {
    // keep it lightweight: geocode with Nominatim and OSRM route like before
    try {
      if (!location) return alert('Bitte Wohnort eingeben.');
      const geourl = `https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(location)}`;
      const gres = await fetch(geourl);
      const gjson = await gres.json();
      if (!gjson || gjson.length === 0) return alert('Wohnort nicht gefunden.');
      const user = { lat: Number(gjson[0].lat), lon: Number(gjson[0].lon), display_name: gjson[0].display_name };
      const routeUrl = `https://router.project-osrm.org/route/v1/driving/${user.lon},${user.lat};${park.lon},${park.lat}?overview=false`;
      const rres = await fetch(routeUrl);
      const rjson = await rres.json();
      if (!rjson.routes || rjson.routes.length === 0) return alert('Route konnte nicht berechnet werden.');
      const distKmOneWay = rjson.routes[0].distance / 1000;
      const totalKm = roundtrip ? distKmOneWay * 2 : distKmOneWay;
      const liters = (totalKm * consumption) / 100;
      const cost = liters * fuelPrice;
      // show result
      alert(`${park.name}\nEntfernung (one-way): ${distKmOneWay.toFixed(1)} km\nGesamt km: ${totalKm.toFixed(1)} km\nTreibstoff: ${liters.toFixed(2)} L\nBenzinkosten: € ${cost.toFixed(2)}\nAusgangsadresse: ${user.display_name}`);
    } catch (e) {
      console.error(e);
      alert('Fehler bei der Berechnung');
    }
  };

  const handleOpenTickets = (url) => {
    window.open(url, '_blank', 'noopener');
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-800">
      <header className="max-w-7xl mx-auto p-6">
        <h1 className="text-3xl font-extrabold">Park‑Check — Master / Detail</h1>
        <p className="text-sm text-slate-600 mt-1">Liste der Parks links — Details rechts. Auswahl wird in localStorage gespeichert.</p>
      </header>

      <main className="max-w-7xl mx-auto p-6 grid gap-6 md:grid-cols-3">
        <aside className="md:col-span-1">
          <h2 className="text-sm font-semibold mb-3">Parks</h2>
          <ParkList parks={parks} selectedId={selectedId} onSelect={selectPark} onWeather={fetchWeather} onTickets={handleOpenTickets} />
        </aside>

        <section className="md:col-span-2">
          <ParkDetail
            park={selectedPark}
            weather={weatherData[selectedId]}
            weatherLoading={weatherLoading[selectedId]}
            weatherError={weatherError[selectedId]}
            onFetchWeather={fetchWeather}
            onCalculateTravel={handleCalculateTravel}
          />
        </section>
      </main>
    </div>
  );
}