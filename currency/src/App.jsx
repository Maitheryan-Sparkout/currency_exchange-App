import { useState } from 'react'
import './App.css'

function App(){
  const[amount,setAmount]=useState(1);
  const[from,setFrom]=useState("USD");
  const[to,setTo]=useState("INR");
  const[result,SetResult]=useState(null);

  const API_KEY="6d7817d86e5950f85f4ee42e" ;
  const convertCurrency =async ()=>{
    try{
    const response=await fetch(
      `https://v6.exchangerate-api.com/v6/${API_KEY}/latest/${from}`
     
    );
    const data=await response.json();
    console.log(data);
    const rate=data.conversion_rates[to];
    SetResult((Number(amount)*rate).toFixed(2));
  }
  catch(error){
    console.log(error);
  }

  };
  return(
    <div className='input'>
      <h1>Currency Exchange</h1>

      <input
      type="number"
      value={amount}
      onChange={(e)=> setAmount(e.target.value)} />

      <select value={from} onChange={(e)=> setFrom(e.target.value)}>
      <option value="USD">USD</option>
      <option value="INR">INR</option>
      <option value="EUR">EUR</option>
      <option value="GBP">GBP</option>
        </select>

        <select value={to} onChange={(e)=>  setTo(e.target.value)}>
          <option value="INR">INR</option>
          <option value="USD">USD</option>
          <option value="EUR">EUR</option>
          <option value="GBP">GBP</option>
        </select>
<div>
        <button onClick={convertCurrency}> 
          Convert
        </button>
        </div>
        {result && (
          <h2>
            {amount} {from}={result} {to}
          </h2>
        )}
    </div>
  );
}
export default App;

