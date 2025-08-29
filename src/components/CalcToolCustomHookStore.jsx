
import { useState, useCallback } from "react";
import { useCalcToolStore } from "../hooks/useCalcToolStore";


export const CalcTool = () => {

  const calcToolStore = useCalcToolStore();

  // component state - is state that is local to the component
  // purpose of the state is to capture data of an input field
  const [num, setNum] = useState(0);

  // add (action)
  const add = useCallback(() => {
    calcToolStore.add(num);
    setNum(0);
  }, [calcToolStore, num]);

  // subtract (action)
  const subtract = useCallback(() => {
    // update the state (reducer)
    calcToolStore.subtract(num);
    setNum(0);
  }, [calcToolStore, num]);


  return (
    <>
    <header>
      <h1>Calc Tool</h1>
    </header>
    <form>
      <div>Result: {calcToolStore.result}</div>
      <label>
        Num Input:
        <input type="number" value={num}
          onChange={e => setNum(e.target.valueAsNumber)} />
      </label>
      <fieldset>
        <button type="button" onClick={add}>+</button>
        <button type="button" onClick={subtract}>-</button>
      </fieldset>
    </form>
    </>
  );


};
