import { useState, useEffect, useCallback } from 'react';

const LS_KEY = 'ep-app:parks';

const makeLogoDataUri = (text, bg = '#ffffff', fg = '#0f172a') => {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 100'>
    <rect width='100%' height='100%' fill='${bg}' rx='8' />
    <text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' font-family='Inter, Arial, sans-serif' font-size='20' fill='${fg}'>${text}</text>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
};

export const DEFAULT_PARKS = {
  europaPark: {
    id: 'europaPark',
    name: 'Europa‑Park (Rust)',
    lat: 48.26807,
    lon: 7.72107,
    parkingFee: 10.0,
    ticketsUrl: 'https://tickets.mackinternational.de/',
    logo: '/images/Europa-Park.svg.png',
    ageGroups: 'Kinder, Familien, Jugendliche',
    recommendation: 'Sehr familienfreundlich — großes Angebot für alle Altersklassen',
    address: {
      line1: 'Europa‑Park‑Straße 2',
      city: '77977 Rust',
      country: 'Deutschland',
    },
  },
  phantasialand: {
    id: 'phantasialand',
    name: 'Phantasialand (Brühl)',
    lat: 50.8219,
    lon: 6.8839,
    parkingFee: 8.0,
    ticketsUrl: 'https://www.phantasialand.de/de/themenpark/preise-und-tickets/',
    logo: '/images/Phantasialand-Schmidt-und-Loeffelhardt-Logo.webp',
    ageGroups: 'Familien, Jugendliche, Adrenalinfans',
    recommendation: 'Gute Shows und thematische Bereiche — eher kompakter Park',
    address: {
      line1: 'Brühler Straße / Kesselerweg',
      city: '50321 Brühl',
      country: 'Deutschland',
    },
  },
  plopsaland: {
    id: 'plopsaland',
    name: 'Plopsaland DE (Haßloch)',
    lat: 49.3184,
    lon: 8.2176,
    parkingFee: 6.0,
    ticketsUrl: 'https://www.plopsa.com/de/plopsaland-deutschland/tickets',
    logo: '/images/HPH25_PlopsalandDeutschland_Logo-4x3.jpg.webp',
    ageGroups: 'Kleine Kinder & Familien',
    recommendation: 'Sehr kinderorientiert — ideal für jüngere Kinder',
    address: {
      line1: 'Plopsa‑Allee',
      city: '67454 Haßloch',
      country: 'Deutschland',
    },
  },
};

export default function useParks() {
  const [parks, setParks] = useState(DEFAULT_PARKS);
  const [selectedId, setSelectedId] = useState(Object.keys(DEFAULT_PARKS)[0]);
  const [favorites, setFavorites] = useState({});

  // load persisted selection and favorites
  useEffect(() => {
    try {
      const raw = localStorage.getItem(LS_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (parsed.selectedId) setSelectedId(parsed.selectedId);
      if (parsed.favorites) setFavorites(parsed.favorites);
      if (parsed.parks) setParks((p) => ({ ...p, ...parsed.parks }));
    } catch (e) {
      // ignore
    }
  }, []);

  // persist
  useEffect(() => {
    const payload = { selectedId, favorites, parks };
    try {
      localStorage.setItem(LS_KEY, JSON.stringify(payload));
    } catch (e) {
      // ignore quota errors
    }
  }, [selectedId, favorites, parks]);

  const selectPark = useCallback((id) => {
    if (!parks[id]) return;
    setSelectedId(id);
  }, [parks]);

  const toggleFavorite = useCallback((id) => {
    setFavorites((f) => ({ ...f, [id]: !f[id] }));
  }, []);

  const updateParkingFee = useCallback((id, fee) => {
    setParks((p) => ({ ...p, [id]: { ...p[id], parkingFee: fee } }));
  }, []);

  return {
    parks,
    selectedId,
    selectedPark: parks[selectedId],
    selectPark,
    favorites,
    toggleFavorite,
    updateParkingFee,
  };
}