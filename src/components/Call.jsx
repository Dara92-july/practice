import React, { useState } from "react";

const Child = ({ onClick }) => {
  console.log("Child re-rendered");
  return <button onClick={onClick}>Click Child</button>;
};

const App = () => {
  const [count, setCount] = useState(0);

  const handleClick = () => {
    console.log("Child button clicked");
  };

  return (
    <div>
      <h1>{count}</h1>
      <button onClick={() => setCount(count + 1)}>
        Increase
      </button>

      <Child onClick={handleClick} />
    </div>
  );
};

export default App;