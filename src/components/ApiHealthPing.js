import React, { useEffect, useState } from 'react';
import API from '../services/api';

export default function ApiHealthPing() {
  const [down, setDown] = useState(false);

  useEffect(() => {
    let cancelled = false;

    const ping = async () => {
      try {
        await API.get('/health');
        if (!cancelled) setDown(false);
      } catch {
        if (!cancelled) setDown(true);
      }
    };

    ping();
    const interval = setInterval(ping, 15000);
    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, []);

  if (!down) return null;

  return (
    <div className="toast error" role="status">
      Backend indisponible: démarre l’API sur le port 8000.
    </div>
  );
}

