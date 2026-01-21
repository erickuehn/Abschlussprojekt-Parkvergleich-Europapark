import React, { useState } from 'react';

export default function ParkCard({ park, onSelect, onWeather, isSelected, onTickets }) {
  const [imgMissing, setImgMissing] = useState(false);

  return (
    <div className={`p-4 rounded-lg border ${isSelected ? 'border-indigo-500 bg-indigo-50' : 'bg-white'}`}>
      {/* Logo-Bereich */}
      <div className="mb-3">
        {park.logo && !imgMissing ? (
          <div className="h-20 flex items-center justify-center bg-slate-50 rounded overflow-hidden">
            <img
              src={park.logo}
              alt={`${park.name} Logo`}
              className="h-full object-contain"
              onError={() => {
                console.warn('Logo konnte nicht geladen werden:', park.logo);
                setImgMissing(true);
              }}
            />
          </div>
        ) : (
          <div className="h-20 flex items-center justify-center bg-slate-50 rounded text-slate-500 font-semibold">
            {park.name.split(' ')[0]}
          </div>
        )}
      </div>

      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="font-semibold text-slate-800">{park.name}</h3>
          <p className="text-sm text-slate-600">Parkgebühr: €{park.parkingFee.toFixed(2)}</p>
        </div>
        <div className="flex flex-col gap-2">
          <button onClick={() => onSelect(park.id)} className="text-xs px-2 py-1 bg-slate-100 rounded">Details</button>
        </div>
      </div>

      {/* Anschrift unter dem Details-Button */}
      {park.address && (
        <div className="mt-2 text-xs text-slate-500">
          <div>{park.address.line1}</div>
          <div>{park.address.city} • {park.address.country}</div>
        </div>
      )}

      <div className="mt-3 flex gap-2">
        <button onClick={() => onTickets(park.ticketsUrl)} className="text-xs px-3 py-1 bg-blue-600 text-white rounded">Tickets</button>
        <button onClick={() => onWeather(park.id, park.lat, park.lon)} className="text-xs px-3 py-1 bg-sky-100 text-sky-800 rounded">Wetter</button>
      </div>
    </div>
  );
}