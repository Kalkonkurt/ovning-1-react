import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState<number>(0);
  console.log(count);
  return (
    <div className="counter-container">
      <button className="button" onClick={() => setCount((prev) => prev - 1)}>
        decrease
      </button>
      <button className="button" onClick={() => setCount((prev) => prev + 1)}>
        increase
      </button>
      <div className="count">Count: {count}</div>
      {count >= 6 && <p className="Warning">Count is grater than 5!</p>}
      {count <= 0 && <p className="Warning">Count is below zero!</p>}
    </div>
  );
}
export default Counter;
