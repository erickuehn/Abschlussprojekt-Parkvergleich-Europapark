import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import useParks from '../hooks/useParks';
import useWeather from '../hooks/useWeather';
import ParkDetail from '../components/ParkDetail';

export default function ParkDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { parks, selectedId, selectedPark, selectPark } = useParks();
  const { data: weatherData, loading: weatherLoading, error: weatherError, fetchWeather } = useWeather();

  useEffect(() => {
    if (id) {
      // wenn id ungültig ist, zurück zur Übersicht
      if (!parks[id]) {
        navigate('/', { replace: true });
        return;
      }
      selectPark(id);
    }
  }, [id, parks, selectPark, navigate]);

  const handleCalculateTravel = async ({ location, consumption, fuelPrice, roundtrip, park }) => {
    if (!location) return alert('Bitte Wohnort eingeben.');
    try {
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
      alert(`${park.name}\nEntfernung (one-way): ${distKmOneWay.toFixed(1)} km\nGesamt km: ${totalKm.toFixed(1)} km\nTreibstoff: ${liters.toFixed(2)} L\nBenzinkosten: € ${cost.toFixed(2)}\nAusgangsadresse: ${user.display_name}`);
    } catch (e) {
      console.error(e);
      alert('Fehler bei der Berechnung');
    }
  };

  // ParkDetail erwartet park, weather, weatherLoading, weatherError, onFetchWeather, onCalculateTravel
  return (
    <div className="max-w-4xl mx-auto p-4">
      <ParkDetail
        park={selectedPark}
        weather={weatherData[selectedId]}
        weatherLoading={weatherLoading[selectedId]}
        weatherError={weatherError[selectedId]}
        onFetchWeather={fetchWeather}
        onCalculateTravel={handleCalculateTravel}
      />
    </div>
  );
}