import { useState } from 'react';

function App(){
  const [count, setCount] = useState(0);
  const incrementCount = () => {
    setCount(count + 1);
  }
  const decrementCount = () => {
    setCount(count - 1);
  }
  const resetCount = () =>{
    setCount(0);
  }

  return (
    <div className='contador-container'>
      <h1>Contador de Cliques</h1>
      <p>Cliques: {count}</p>
      <button className='increment' onClick={incrementCount}>Incrementar</button>
      <button className='decrement' onClick={decrementCount}>Decrementar</button>
      <button className='reset' onClick={resetCount}>Reset</button>
    </div>
  );
}

export default App;