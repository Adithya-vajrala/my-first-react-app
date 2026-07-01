import React, { useState } from 'react'

function Cricket() {
    let [scroe, setscroe] = useState(0);
    let [wickets, setWicket] = useState(0);
    let [balls, setBalls] = useState(0);
    const overs = `${Math.floor(balls / 6)}.${balls % 6}`
    function addRuns(runs){
      setscroe(scroe + runs);
      setBalls(balls + 1);
    }
    function addWicket(){
      setWicket(wickets + 1 );
      setBalls(balls + 1);
    }
    const matchOver = balls == 30;
    const allOut = wickets == 10;

  return (
    <>
      <h1>{scroe}/{wickets} ({overs})</h1>
      <br />
          <div class="buttons">
            <button onClick={() => addRuns(1)} disabled = {matchOver || allOut}>+1</button>
            <button onClick={() => addRuns(2)} disabled = {matchOver || allOut}>+2</button>
            <button onClick={() => addRuns(3)} disabled = {matchOver || allOut}>+3</button>        
            <button onClick={() => addRuns(4)} disabled = {matchOver || allOut}>+4</button>           
            <button onClick={() => addRuns(5)} disabled = {matchOver || allOut}>+5</button>          
            <button onClick={() => addRuns(6)} disabled = {matchOver || allOut}>+6</button>
            <button onClick={() => setscroe(scroe + 1)} disabled = {matchOver || allOut}>wide</button>
            </div>  
            <br />
            <button onClick={() => addWicket()} disabled={matchOver || allOut}>Wicket</button> 

            <ul>
              <li>{Math.floor(balls / 6)} over : </li>
              </ul>       
          
        </>
  )
}

export default Cricket
