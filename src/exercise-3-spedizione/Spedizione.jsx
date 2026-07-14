import { useState, useEffect } from 'react';

export default function Spedizione() {
  const [larghezza, setLarghezza] = useState('');
  const [altezza, setAltezza] = useState('');
  const [profondita, setProfondita] = useState('');
  const [costo, setCosto] = useState(null);
  const [messaggio, setMessaggio] = useState('');

  useEffect(() => {
    const l = parseFloat(larghezza) || 0;
    const a = parseFloat(altezza) || 0;
    const p = parseFloat(profondita) || 0;
    const totale = l + a + p;
    
    if (totale === 0) {
      setCosto(null);
      setMessaggio('');
    } else if (totale < 150) {
      setCosto(12);
      setMessaggio('Costo fisso');
    } else if (totale <= 750) {
      setCosto(totale * 0.1);
      setMessaggio('10% delle dimensioni totali');
    } else {
      setCosto(null);
      setMessaggio('Pacco troppo ingombrante, spedizione non possibile');
    }
  }, [larghezza, altezza, profondita]);

  return (
    <div>
      <h2>Calcolo Spedizione Pacco</h2>
      <div>
        <label>Larghezza (cm): </label>
        <input type="number" value={larghezza} onChange={(e) => setLarghezza(e.target.value)} />
      </div>
      <div>
        <label>Altezza (cm): </label>
        <input type="number" value={altezza} onChange={(e) => setAltezza(e.target.value)} />
      </div>
      <div>
        <label>Profondità (cm): </label>
        <input type="number" value={profondita} onChange={(e) => setProfondita(e.target.value)} />
      </div>
      <div>
        {costo !== null ? (
          <strong>Costo spedizione: €{costo.toFixed(2)} ({messaggio})</strong>
        ) : (
          <strong style={{ color: 'red' }}>{messaggio}</strong>
        )}
      </div>
    </div>
  );
}
