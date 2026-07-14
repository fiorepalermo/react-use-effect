import Bolletta from './exercise-1-bolletta/Bolletta';
import Pagamento from './exercise-2-pagamento/Pagamento';
import Spedizione from './exercise-3-spedizione/Spedizione';
import Finanziamento from './exercise-4-finanziamento/Finanziamento';
import Viaggio from './exercise-5-viaggio/Viaggio';
import Carburante from './exercise-6-carburante/Carburante';

function App() {
  return (
    <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
      <h1>React useEffect - Esercizi</h1>
      
      <div style={{ border: '1px solid #ccc', padding: '20px', marginBottom: '40px' }}>
        <Bolletta />
      </div>
      
      <div style={{ border: '1px solid #ccc', padding: '20px', marginBottom: '40px' }}>
        <Pagamento />
      </div>
      
      <div style={{ border: '1px solid #ccc', padding: '20px', marginBottom: '40px' }}>
        <Spedizione />
      </div>
      
      <div style={{ border: '1px solid #ccc', padding: '20px', marginBottom: '40px' }}>
        <Finanziamento />
      </div>
      
      <div style={{ border: '1px solid #ccc', padding: '20px', marginBottom: '40px' }}>
        <Viaggio />
      </div>
      
      <div style={{ border: '1px solid #ccc', padding: '20px', marginBottom: '40px' }}>
        <Carburante />
      </div>
    </div>
  );
}

export default App;
