import { useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  function increase() {
    setCount(count + 1);
  }

  function decrease() {
    setCount(count - 1);
  }

  function reset() {
    setCount(0);
  }

  return (
    <div>
      <h1>Counter App</h1>
      <br />
      <br />
      <h2>Count: {count}</h2>
      <br />
      <br />
      <button onClick={increase}>+</button>
      <br />
      <br />
      <button onClick={decrease}>-</button>
      <br />
      <br />
      <button onClick={reset}>Reset</button>
    </div>
  );
}

export default App;