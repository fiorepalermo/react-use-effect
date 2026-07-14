import { useState, useEffect } from 'react';

export default function Carburante() {
  const [km, setKm] = useState('');
  const [consumo, setConsumo] = useState('');
  const [prezzoBenzina, setPrezzoBenzina] = useState('');
  const [litri, setLitri] = useState(null);
  const [costoTotale, setCostoTotale] = useState(null);

  useEffect(() => {
    const k = parseFloat(km) || 0;
    const c = parseFloat(consumo) || 0;
    const p = parseFloat(prezzoBenzina) || 0;
    
    if (k > 0 && c > 0 && p > 0) {
      const litriCalc = k / c;
      const costoCalc = litriCalc * p;
      setLitri(litriCalc);
      setCostoTotale(costoCalc);
    } else {
      setLitri(null);
      setCostoTotale(null);
    }
  }, [km, consumo, prezzoBenzina]);

  return (
    <div>
      <h2>Stima Consumo Carburante</h2>
      <div>
        <label>Km da percorrere: </label>
        <input type="number" value={km} onChange={(e) => setKm(e.target.value)} />
      </div>
      <div>
        <label>Consumo medio (km/litro): </label>
        <input type="number" value={consumo} onChange={(e) => setConsumo(e.target.value)} step="0.1" />
      </div>
      <div>
        <label>Prezzo benzina (€/litro): </label>
        <input type="number" value={prezzoBenzina} onChange={(e) => setPrezzoBenzina(e.target.value)} step="0.01" />
      </div>
      {litri !== null && (
        <div>
          <div>Litri necessari: <strong>{litri.toFixed(2)} L</strong></div>
          <div>Costo totale viaggio: <strong>€{costoTotale.toFixed(2)}</strong></div>
        </div>
      )}
    </div>
  );
}
