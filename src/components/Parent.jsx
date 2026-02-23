import React, { useEffect, useState } from "react";
import Child from "./common/Child";

function Parent() {
  const [count, setCount] = useState(0);
  const[value,setValue]=useState(0)
  const increment=()=>{
    setCount
    setCount(count+1)
  }
  useEffect(()=>{
    console.log("Parent component");
    
  })
  return (
    <div>
      <h1>Parent</h1>
      <h3>{count}</h3>
      <hr />
      <button type="button" className="btn btn-primary p-2 m-5 " onClick={increment}>
        Increment
      </button>
      <Child data ={value}/>
    </div>
  );
}

export default Parent;
