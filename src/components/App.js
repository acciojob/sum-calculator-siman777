
import React, { useRef, useState } from "react";
import './../styles/App.css';

const App = () => {
  const [sum,setSum]=useState(0);
  const reference=useRef();
  function handleChange(){
    const num=Number(reference.current.value);
    console.log(num);
    setSum(prev=>prev+num);
  }
  return (
    <div>
        <input ref={reference} type="number" placeholder="enter number" onChange={handleChange}/>
        <h3>{sum}</h3>
    </div>
  )
}

export default App
