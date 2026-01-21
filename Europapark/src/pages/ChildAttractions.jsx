import React from 'react';
import useParks from '../hooks/useParks';

export default function ChildAttractions() {
  const { parks } = useParks();

  return (
    <div className="max-w-7xl mx-auto p-6">
      <header className="mb-6">
        <h1 className="text-2xl font-bold">Kinder‑Attraktionen — Vergleich</h1>
        <p className="text-sm text-slate-600 mt-1">Übersicht der familienrelevanten Angebote in den Parks.</p>
      </header>

      <div className="grid gap-6 md:grid-cols-3">
        {Object.values(parks).map((park) => (
          <article key={park.id} className="bg-white rounded-lg shadow p-4">
            <div className="flex items-center gap-4">
              <div className="w-20 h-20 flex items-center justify-center bg-slate-50 rounded overflow-hidden">
                {park.logo ? (
                  <img
                    src={park.logo}
                    alt={`${park.name} Logo`}
                    className="h-full object-contain"
                    onError={(e) => { e.currentTarget.style.display = 'none'; }}
                  />
                ) : (
                  <div className="text-slate-500 font-semibold">{park.name.split(' ')[0]}</div>
                )}
              </div>
              <div>
                <h2 className="text-lg font-semibold">{park.name}</h2>
                <div className="text-xs text-slate-500 mt-1">Parkgebühr: €{(park.parkingFee ?? 0).toFixed(2)}</div>
              </div>
            </div>

            <div className="mt-4 space-y-3">
              <div className="p-3 rounded bg-sky-300 text-slate-900">
                <h3 className="font-semibold text-sm mb-1">Altersgruppen</h3>
                <p className="text-sm">{park.ageGroups || 'Informationen nicht verfügbar'}</p>
              </div>

              <div className="p-3 rounded bg-sky-300 text-slate-900">
                <h3 className="font-semibold text-sm mb-1">Empfehlung</h3>
                <p className="text-sm">{park.recommendation || 'Keine Empfehlung hinterlegt'}</p>
              </div>

              <div className="p-3 rounded border bg-emerald-100 text-slate-900">
                <h4 className="font-semibold text-sm mb-1">Familien‑Hinweis</h4>
                <p className="text-sm text-slate-700">
                  Kurzprofil: familienfreundliche Attraktionen, Spielplätze, Shows. Details im Park‑Detail.
                </p>
              </div>

              <div className="mt-3 flex gap-2">
                <a href={park.ticketsUrl} target="_blank" rel="noopener noreferrer" className="px-3 py-2 bg-blue-600 text-white rounded text-sm">Ticketshop</a>
                <a href={`/park/${park.id}`} className="px-3 py-2 bg-slate-100 rounded text-sm">Details</a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}