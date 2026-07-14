import { useState, useEffect } from 'react';

export default function Finanziamento() {
  const [importo, setImporto] = useState('');
  const [durata, setDurata] = useState('');
  const [rataMensile, setRataMensile] = useState(null);
  const [tasso, setTasso] = useState(5);

  useEffect(() => {
    const imp = parseFloat(importo) || 0;
    const dur = parseInt(durata) || 0;
    
    if (imp > 0 && dur > 0) {
      const multipli = Math.floor(dur / 10);
      const tassoCalcolato = 5 - (multipli * 0.25);
      setTasso(tassoCalcolato);
      
      const tassoMensile = tassoCalcolato / 100 / 12;
      const mesi = dur * 12;
      const rata = imp * tassoMensile / (1 - Math.pow(1 + tassoMensile, -mesi));
      setRataMensile(rata);
    } else {
      setRataMensile(null);
    }
  }, [importo, durata]);

  return (
    <div>
      <h2>Calcolo Rata Finanziamento</h2>
      <div>
        <label>Importo totale (€): </label>
        <input type="number" value={importo} onChange={(e) => setImporto(e.target.value)} step="0.01" />
      </div>
      <div>
        <label>Durata (anni): </label>
        <input type="number" value={durata} onChange={(e) => setDurata(e.target.value)} />
      </div>
      <div>Tasso applicato: <strong>{tasso}%</strong></div>
      {rataMensile !== null && (
        <div>Rata mensile: <strong>€{rataMensile.toFixed(2)}</strong></div>
      )}
    </div>
  );
}
