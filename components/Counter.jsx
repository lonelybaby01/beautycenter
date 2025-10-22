import React, { useState } from 'react';
import '../styles/Counter.css';

const Counter = () => {
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount(count + 1);
  };

  const decrement = () => {
    setCount(count - 1);
  };

  const reset = () => {
    setCount(0);
  };

  return (
    <div className="counter-container">
      <h2>Counter App</h2>
      <div className="counter-display">
        <span className={count < 0 ? 'negative' : count > 0 ? 'positive' : ''}>
          {count}
        </span>
      </div>
      <div className="counter-buttons">
        <button onClick={decrement} className="btn decrease">-</button>
        <button onClick={reset} className="btn reset">Reset</button>
        <button onClick={increment} className="btn increase">+</button>
      </div>
    </div>
  );
};

export default Counter; 