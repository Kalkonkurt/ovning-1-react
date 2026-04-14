import './App.css';
import UserCard from '../src/components/UserCard';
import Counter from '../src/components/Counter';
import { useEffect, useState } from 'react';

function App() {
  const [showCard, setShowCard] = useState<boolean>(false);

  useEffect(() => {
    console.log('App component mounted');
  }, []);
  return (
    <>
      <button onClick={() => setShowCard((prev) => !prev)}>{showCard ? 'hide' : 'show'}</button>

      {showCard && <UserCard name="Lame Dough" age={666} email="lamedough666@email.com" />}
      <Counter />
    </>
  );
}

export default App;
