import React from 'react';
import { NavLink } from 'react-router-dom';

export default function Navbar() {
  const linkClass = ({ isActive }) =>
    `px-3 py-2 rounded text-sm ${isActive ? 'bg-indigo-600 text-white' : 'text-slate-700 hover:bg-slate-100'}`;

  return (
    <header className="bg-white border-b">
      <div className="max-w-7xl mx-auto flex items-center justify-between p-4">
        <div className="flex items-center gap-4">
          <NavLink to="/" className="text-xl font-bold text-slate-800">Park‑Check</NavLink>
          <nav className="hidden sm:flex gap-2">
            <NavLink to="/" end className={linkClass}>Übersicht</NavLink>
            <NavLink to="/parks" className={linkClass}>Parks</NavLink>
            <NavLink to="/kinder" className={linkClass}>Kinder‑Attraktionen</NavLink>
            <NavLink to="/essen" className={linkClass}>Essen &amp; Trinken</NavLink>
          </nav>
        </div>

        <div className="text-sm text-slate-500 hidden md:block">Vergleich: Europa‑Park · Phantasialand · Plopsaland</div>

        <div className="sm:hidden">
          {/* einfacher Mobile-Fallback: Links unter Header anzeigen bei Bedarf */}
          <details className="relative">
            <summary className="px-3 py-2 bg-slate-100 rounded">Menu</summary>
            <div className="absolute right-0 mt-2 w-40 bg-white border rounded shadow">
              <NavLink to="/" end className="block px-3 py-2 text-sm hover:bg-slate-50">Übersicht</NavLink>
              <NavLink to="/parks" className="block px-3 py-2 text-sm hover:bg-slate-50">Parks</NavLink>
              <NavLink to="/kinder" className="block px-3 py-2 text-sm hover:bg-slate-50">Kinder</NavLink>
              <NavLink to="/essen" className="block px-3 py-2 text-sm hover:bg-slate-50">Essen</NavLink>
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}