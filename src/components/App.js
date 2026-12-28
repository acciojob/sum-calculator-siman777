
import React, { useEffect, useRef, useState } from "react";
import './../styles/App.css';

const App = () => {
  const [sum, setSum] = useState();
  const [numbers, setNumbers] = useState([])
  function handleChange(e) {
    const num = parseInt(e.target.value, 10)
    if (!Number.isNaN(num)) setNumbers(prev => [...prev, num]);
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      const res = numbers.reduce((acc, ele) => {
        return acc + ele;
      }, 0)
      setSum(res);
    }, 0);

    return () => clearTimeout(timer);
  }, [numbers])


  return (
    <div>
      <input type="number" placeholder="enter number" onChange={handleChange} />
      <h3>{sum}</h3>
    </div>
  )
}

export default App
