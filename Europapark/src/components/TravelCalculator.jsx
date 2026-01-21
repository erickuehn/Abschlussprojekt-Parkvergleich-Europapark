import React, { useState } from 'react';

export default function TravelCalculator({ park, onCalculate }) {
  const [location, setLocation] = useState('');
  const [consumption, setConsumption] = useState(7.0);
  const [fuelPrice, setFuelPrice] = useState(1.8);
  const [roundtrip, setRoundtrip] = useState(true);

  return (
    // kompakterer Reisekostenrechner: kleinere Abstände, reduzierte Höhen und responsive Breite
    <div className="p-3 bg-sky-50 rounded-lg border border-sky-200 shadow-sm max-w-md w-full">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onCalculate({ location, consumption, fuelPrice, roundtrip, park });
        }}
      >
        <div className="flex flex-col gap-2">
          <input
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="Wohnort (Ort oder PLZ)"
            className="w-full px-2 py-1 text-sm border rounded focus:outline-none focus:ring-1 focus:ring-sky-300"
          />

          <div className="grid grid-cols-2 gap-2">
            <input
              type="number"
              step="0.1"
              value={consumption}
              onChange={(e) => setConsumption(Number(e.target.value) || 0)}
              className="w-full px-2 py-1 text-sm border rounded focus:outline-none focus:ring-1 focus:ring-sky-300"
              placeholder="L/100km"
              aria-label="Verbrauch L/100km"
            />
            <input
              type="number"
              step="0.01"
              value={fuelPrice}
              onChange={(e) => setFuelPrice(Number(e.target.value) || 0)}
              className="w-full px-2 py-1 text-sm border rounded focus:outline-none focus:ring-1 focus:ring-sky-300"
              placeholder="€/L"
              aria-label="Benzinpreis €"
            />
          </div>

          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={roundtrip}
              onChange={() => setRoundtrip((r) => !r)}
              className="h-4 w-4"
            />
            Hin+Rück
          </label>

          <div className="flex gap-2 justify-end">
            <button
              className="px-3 py-1 text-sm bg-blue-600 text-white rounded hover:bg-blue-700"
              type="submit"
            >
              Berechnen
            </button>
            <button
              type="button"
              onClick={() => {
                setLocation('');
                setConsumption(7);
                setFuelPrice(1.8);
                setRoundtrip(true);
              }}
              className="px-3 py-1 text-sm bg-gray-200 rounded hover:bg-gray-300"
            >
              Reset
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}