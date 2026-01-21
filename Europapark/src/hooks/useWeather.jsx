import { useState, useCallback } from 'react';

// simple hook to fetch current weather from Open‑Meteo for given coords
export default function useWeather() {
  const [data, setData] = useState({});
  const [loading, setLoading] = useState({});
  const [error, setError] = useState({});

  const fetchWeather = useCallback(async (key, lat, lon) => {
    setError((e) => ({ ...e, [key]: '' }));
    setLoading((l) => ({ ...l, [key]: true }));
    try {
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&timezone=auto`;
      const res = await fetch(url);
      if (!res.ok) throw new Error('Wetterdaten konnten nicht geladen werden.');
      const json = await res.json();
      if (!json.current_weather) throw new Error('Keine Wetterdaten vorhanden.');
      setData((d) => ({ ...d, [key]: json.current_weather }));
      setError((e) => ({ ...e, [key]: '' }));
    } catch (err) {
      setError((e) => ({ ...e, [key]: err.message || 'Fehler beim Laden der Wetterdaten' }));
    } finally {
      setLoading((l) => ({ ...l, [key]: false }));
    }
  }, []);

  return { data, loading, error, fetchWeather };
}