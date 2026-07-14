import { useState, useEffect } from 'react';

const prezzi = {
  standard: 80,
  premium: 120,
  VIP: 200,
};

export default function Viaggio() {
  const [camere, setCamere] = useState('');
  const [notti, setNotti] = useState('');
  const [tipo, setTipo] = useState('standard');
  const [preventivo, setPreventivo] = useState(null);

  useEffect(() => {
    const c = parseInt(camere) || 0;
    const n = parseInt(notti) || 0;
    const prezzoNotte = prezzi[tipo] || 0;
    
    if (c > 0 && n > 0) {
      setPreventivo(c * n * prezzoNotte);
    } else {
      setPreventivo(null);
    }
  }, [camere, notti, tipo]);

  return (
    <div>
      <h2>Configuratore Viaggio</h2>
      <div>
        <label>Numero camere: </label>
        <input type="number" value={camere} onChange={(e) => setCamere(e.target.value)} min="1" />
      </div>
      <div>
        <label>Numero notti: </label>
        <input type="number" value={notti} onChange={(e) => setNotti(e.target.value)} min="1" />
      </div>
      <div>
        <label>Tipo alloggio: </label>
        <select value={tipo} onChange={(e) => setTipo(e.target.value)}>
          <option value="standard">Standard (€80/notte)</option>
          <option value="premium">Premium (€120/notte)</option>
          <option value="VIP">VIP (€200/notte)</option>
        </select>
      </div>
      {preventivo !== null && (
        <div>
          <h3>Riepilogo</h3>
          <p>Camere: {camere}, Notti: {notti}, Tipo: {tipo}</p>
          <strong>Preventivo totale: €{preventivo.toFixed(2)}</strong>
        </div>
      )}
    </div>
  );
}
