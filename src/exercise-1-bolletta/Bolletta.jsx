import { useState, useEffect } from 'react';

export default function Bolletta() {
  const [costoKwh, setCostoKwh] = useState('');
  const [consumoGiornaliero, setConsumoGiornaliero] = useState('');
  const [mensile, setMensile] = useState(0);
  const [annuale, setAnnuale] = useState(0);
  const SOGLIA = 100;

  useEffect(() => {
    const ck = parseFloat(costoKwh);
    const cg = parseFloat(consumoGiornaliero);
    if (!isNaN(ck) && !isNaN(cg)) {
      const mensileCalc = ck * cg * 30;
      const annualeCalc = mensileCalc * 12;
      setMensile(mensileCalc);
      setAnnuale(annualeCalc);
    }
  }, [costoKwh, consumoGiornaliero]);

  return (
    <div>
      <h2>Stima Bolletta Elettrica</h2>
      <div>
        <label>Costo al kWh (€): </label>
        <input type="number" value={costoKwh} onChange={(e) => setCostoKwh(e.target.value)} step="0.01" />
      </div>
      <div>
        <label>Consumo medio giornaliero (kWh): </label>
        <input type="number" value={consumoGiornaliero} onChange={(e) => setConsumoGiornaliero(e.target.value)} step="0.1" />
      </div>
      <div>Costo stimato mensile: <strong style={{ color: mensile > SOGLIA ? 'red' : 'inherit' }}>€{mensile.toFixed(2)}</strong></div>
      <div>Costo stimato annuale: <strong>€{annuale.toFixed(2)}</strong></div>
    </div>
  );
}
