import React from 'react';
import { Link } from 'react-router-dom';

export default function FoodDrink() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <header className="max-w-6xl mx-auto p-6 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-extrabold">Essen & Trinken — Vergleich</h1>
          <p className="mt-1 text-slate-600 text-sm">Kurzer Vergleich: Preisniveau, Familienangebote, Snacks (Richtwerte)</p>
        </div>
        <nav className="flex gap-3">
          <Link to="/" className="px-3 py-2 bg-gray-200 rounded text-sm">Zurück</Link>
          <Link to="/kinder" className="px-3 py-2 bg-blue-600 text-white rounded text-sm">Kinder‑Attraktionen</Link>
        </nav>
      </header>

      <main className="max-w-6xl mx-auto p-6 space-y-6">
        <section className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-lg font-semibold mb-3">Kurzübersicht</h2>
          <p className="text-sm text-slate-700">Bewertet werden: durchschnittlicher Preis einer Hauptmahlzeit, Verfügbarkeit familienfreundlicher Menüs, Snacks & Preis-Leistung. Angaben sind Richtwerte aus Projektnotizen.</p>
        </section>

        <section className="bg-white p-6 rounded-xl shadow">
          <h3 className="text-lg font-semibold mb-3">Preisvergleich (Richtwerte)</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm table-auto">
              <thead>
                <tr className="text-left text-slate-600">
                  <th className="px-4 py-2">Park</th>
                  <th className="px-4 py-2">Durchschn. Hauptgericht</th>
                  <th className="px-4 py-2">Familien-/Kinderangebote</th>
                  <th className="px-4 py-2">Einschätzung</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t">
                  <td className="px-4 py-3">Europa‑Park</td>
                  <td className="px-4 py-3">≈ 12–18 €</td>
                  <td className="px-4 py-3">Ja, viele Restaurants; Familienmenüs vorhanden</td>
                  <td className="px-4 py-3">Höheres Preisniveau, gutes Angebot</td>
                </tr>
                <tr className="border-t bg-slate-50">
                  <td className="px-4 py-3">Phantasialand</td>
                  <td className="px-4 py-3">≈ 10–16 €</td>
                  <td className="px-4 py-3">Kindergerichte & Restaurants, thematisch hochwertig</td>
                  <td className="px-4 py-3">Mittleres Preisniveau, sehr thematisch</td>
                </tr>
                <tr className="border-t">
                  <td className="px-4 py-3">Plopsaland DE</td>
                  <td className="px-4 py-3">≈ 8–14 €</td>
                  <td className="px-4 py-3">Stark familienorientiert, günstige Kinderportionen</td>
                  <td className="px-4 py-3">Günstigste Option für Familien</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="bg-white p-6 rounded-xl shadow">
          <h3 className="text-lg font-semibold mb-3">Weitere Faktoren</h3>
          <ul className="list-disc pl-5 text-sm text-slate-700">
            <li>Europa‑Park: größeres Restaurantangebot, auch Buffet-/Hoteloptionen; daher mehr Auswahl, aber höhere Preise.</li>
            <li>Phantasialand: hochwertige Gastronomie passend zur Themenwelten, moderates Preisniveau.</li>
            <li>Plopsaland DE: Fokus auf Familien, oft günstigere Snacks und Kinderportionen.</li>
          </ul>
        </section>

        <section className="bg-white p-6 rounded-xl shadow">
          <h3 className="text-lg font-semibold mb-3">Fazit</h3>
          <p className="text-sm text-slate-700">Wenn günstige Verpflegung das wichtigste Kriterium ist, ist Plopsaland DE die beste Wahl. Für Auswahl und Erlebnis (auch außerhalb des Parks) → Europa‑Park. Phantasialand bietet thematisch hochwertige, aber preislich mittlere Optionen.</p>
        </section>
      </main>

      <footer className="max-w-6xl mx-auto p-6 text-xs text-slate-500">
        Preise: Richtwerte, saison- und datumsabhängig. Quellen: Projektnotizen (Europapark.md).
      </footer>
    </div>
  );
}