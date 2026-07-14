import { useState, useEffect } from 'react';

export default function Pagamento() {
  const [numeroCarta, setNumeroCarta] = useState('');
  const [scadenzaMese, setScadenzaMese] = useState('');
  const [scadenzaAnno, setScadenzaAnno] = useState('');
  const [cvv, setCvv] = useState('');
  const [isValid, setIsValid] = useState(false);

  useEffect(() => {
    const isNumeroValido = /^\d{16}$/.test(numeroCarta);
    const isMeseValido = /^(0[1-9]|1[0-2])$/.test(scadenzaMese);
    const isAnnoValido = /^\d{2,4}$/.test(scadenzaAnno);
    const isCvvValido = /^\d{3}$/.test(cvv);
    setIsValid(isNumeroValido && isMeseValido && isAnnoValido && isCvvValido);
  }, [numeroCarta, scadenzaMese, scadenzaAnno, cvv]);

  return (
    <div>
      <h2>Form di Pagamento</h2>
      <div>
        <label>Numero carta: </label>
        <input type="text" value={numeroCarta} onChange={(e) => setNumeroCarta(e.target.value)} maxLength={16} placeholder="16 cifre" />
      </div>
      <div>
        <label>Scadenza (mese): </label>
        <input type="text" value={scadenzaMese} onChange={(e) => setScadenzaMese(e.target.value)} maxLength={2} placeholder="MM" />
      </div>
      <div>
        <label>Scadenza (anno): </label>
        <input type="text" value={scadenzaAnno} onChange={(e) => setScadenzaAnno(e.target.value)} maxLength={4} placeholder="AAAA" />
      </div>
      <div>
        <label>CVV: </label>
        <input type="text" value={cvv} onChange={(e) => setCvv(e.target.value)} maxLength={3} placeholder="3 cifre" />
      </div>
      <button disabled={!isValid}>Paga</button>
    </div>
  );
}
