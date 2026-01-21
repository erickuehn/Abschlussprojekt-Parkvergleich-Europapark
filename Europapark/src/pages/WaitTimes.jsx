import React from 'react';
import { Link } from 'react-router-dom';

export default function WaitTimes() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <header className="max-w-6xl mx-auto p-6 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-extrabold">Wartezeiten — Vergleich</h1>
          <p className="mt-1 text-slate-600 text-sm">Durchschnittliche Wartezeiten je Attraktionstyp (Richtwerte)</p>
        </div>
        <nav className="flex gap-3">
          <Link to="/" className="px-3 py-2 bg-gray-200 rounded text-sm">Start</Link>
          <Link to="/kinder" className="px-3 py-2 bg-blue-600 text-white rounded text-sm">Kinder</Link>
          <Link to="/essen" className="px-3 py-2 bg-green-600 text-white rounded text-sm">Essen</Link>
        </nav>
      </header>

      <main className="max-w-6xl mx-auto p-6 space-y-6">
        <section className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-lg font-semibold mb-3">Kurzübersicht</h2>
          <p className="text-sm text-slate-700">Werte sind Durchschnitts-Richtlinien. Tatsächliche Wartezeiten variieren nach Saison, Wochentag und Tageszeit.</p>
        </section>

        <section className="bg-white p-6 rounded-xl shadow">
          <h3 className="text-lg font-semibold mb-3">Durchschnittliche Wartezeiten (Minuten)</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm table-auto">
              <thead>
                <tr className="text-left text-slate-600">
                  <th className="px-4 py-2">Park</th>
                  <th className="px-4 py-2">Familienfahrten</th>
                  <th className="px-4 py-2">Achterbahnen</th>
                  <th className="px-4 py-2">Wasser‑Attraktionen</th>
                  <th className="px-4 py-2">Spitzenzeiten</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t">
                  <td className="px-4 py-3">Europa‑Park</td>
                  <td className="px-4 py-3">20–40</td>
                  <td className="px-4 py-3">30–80 (Top‑Coaster können länger)</td>
                  <td className="px-4 py-3">15–45</td>
                  <td className="px-4 py-3">Hoch (Ferien/Wochenende)</td>
                </tr>

                <tr className="border-t bg-slate-50">
                  <td className="px-4 py-3">Phantasialand</td>
                  <td className="px-4 py-3">15–35</td>
                  <td className="px-4 py-3">30–90 (Taron / F.L.Y. sehr gefragt)</td>
                  <td className="px-4 py-3">10–30</td>
                  <td className="px-4 py-3">Sehr hoch bei Besucher‑Spitzen</td>
                </tr>

                <tr className="border-t">
                  <td className="px-4 py-3">Plopsaland DE</td>
                  <td className="px-4 py-3">10–25</td>
                  <td className="px-4 py-3">20–40</td>
                  <td className="px-4 py-3">10–30</td>
                  <td className="px-4 py-3">Mäßig, abhängig von Schulferien</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="bg-white p-6 rounded-xl shadow">
          <h3 className="text-lg font-semibold mb-3">Tipps zur Wartezeit‑Reduktion</h3>
          <ul className="list-disc pl-5 text-sm text-slate-700">
            <li>Früh eintreffen oder späte Nachmittagsstunden nutzen.</li>
            <li>Express‑/Fast‑Pass‑Angebote prüfen (falls verfügbar).</li>
            <li>Beliebte Coaster zuerst ansteuern oder Pausen nutzen.</li>
          </ul>
        </section>
      </main>

      <footer className="max-w-6xl mx-auto p-6 text-xs text-slate-500">
        Angaben: Schätzung aus Projektnotizen (Europapark.md). Reale Werte können abweichen.
      </footer>
    </div>
  );
}