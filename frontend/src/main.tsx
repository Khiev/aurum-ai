import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

type Quote = { instrument: string; source: string; bid: number; ask: number; timestamp: string; signal: string };
function App() {
  const [quote, setQuote] = useState<Quote | null>(null);
  const [connected, setConnected] = useState(false);
  useEffect(() => {
    const controller = new AbortController();
    let active = true;
    let timer: ReturnType<typeof setTimeout>;
    async function refresh() {
      const request = new AbortController();
      const abort = () => request.abort();
      controller.signal.addEventListener('abort', abort, { once: true });
      const timeout = setTimeout(() => request.abort(), 5000);
      try {
        const response = await fetch('/api/demo/quote', { signal: request.signal, cache: 'no-store' });
        if (!response.ok) throw new Error('Unavailable');
        const data: Quote = await response.json();
        const age = Date.now() - Date.parse(data.timestamp);
        if (data.instrument !== 'XAU/USD' || data.source !== 'SIMULATED' || data.signal !== 'WAIT' || !Number.isFinite(data.bid) || !Number.isFinite(data.ask) || data.bid <= 0 || data.ask <= data.bid || !Number.isFinite(age) || age > 15000 || age < -5000) throw new Error('Invalid or stale demo quote');
        if (active) { setQuote(data); setConnected(true); }
      } catch { if (active) { setQuote(null); setConnected(false); } }
      finally { clearTimeout(timeout); controller.signal.removeEventListener('abort', abort); if (active) timer = setTimeout(refresh, 2000); }
    }
    void refresh();
    return () => { active = false; controller.abort(); clearTimeout(timer); };
  }, []);
  return <main><header><h1>Aurum AI</h1><span className="badge">SIMULATED DATA — NOT LIVE</span></header>
    <p>Paper-only development foundation. No trading orders or real market prices.</p>
    <section aria-live="polite"><h2>XAU/USD demo</h2><p>Connection: {connected ? 'Connected' : 'Unavailable'}</p>
    <div className="quotes"><article>Demo bid<strong>{quote?.bid.toFixed(2) ?? '—'}</strong></article><article>Demo ask<strong>{quote?.ask.toFixed(2) ?? '—'}</strong></article><article>Signal<strong>WAIT</strong></article></div>
    <p>Demo timestamp: {quote?.timestamp ?? '—'}</p></section></main>;
}
createRoot(document.getElementById('root')!).render(<React.StrictMode><App /></React.StrictMode>);
