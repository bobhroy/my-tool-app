import { useState, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  add, subtract, multiply, divide,
  clear, deleteEntry, selectResult, selectHistory,
  selectErrorMsg,
} from '../slices/calcToolSlice';


export const CalcTool = () => {

  // the useSelector hook will have access to the store
  // so the useSelector hook will use these selectResult
  // function to get the result off the state
  const result = useSelector(selectResult);
  const history = useSelector(selectHistory);
  const errMsg = useSelector(selectErrorMsg);

  // sends actions into the store
  const dispatch = useDispatch();

  const [num, setNum] = useState(0);

  const doAdd = useCallback(() => {
    if (num === "") return;
    const numValue = Number(num);
    if (isNaN(numValue)) return;
    dispatch(add(numValue));
  }, [num, dispatch]);

  const doSubtract = useCallback(() => {
    if (num === "") return;
    const numValue = Number(num);
    if (isNaN(numValue)) return;
    dispatch(subtract(num));
  }, [num, dispatch]);

  const doMultiply = useCallback(() => {
    if (num === "") return;
    const numValue = Number(num);
    if (isNaN(numValue)) return;
    dispatch(multiply(num));
  }, [num, dispatch]);

  const doDivide = useCallback(() => {
    if (num === "") return;
    const numValue = Number(num);
    if (isNaN(numValue)) return;
    dispatch(divide(num));
  }, [num, dispatch]);

  const doClear = useCallback(() => {
    dispatch(clear());
  }, [dispatch]);

  const doDeleteEntry = useCallback((entryId) => {
    dispatch(deleteEntry(entryId));
  }, [dispatch]);

  return (
    <>
      <header>
        <h1>Calc Tool</h1>
      </header>
      <form>
      {errMsg || <div>{errMsg}</div>}
        <div>Result: {result}</div>
        <label>
          Num Input:
          <input type="text" value={num}
            onChange={e => setNum(e.target.value)} />
        </label>
        <fieldset>
          <button type="button" onClick={doAdd}>+</button>
          <button type="button" onClick={doSubtract}>-</button>
          <button type="button" onClick={doMultiply}>*</button>
          <button type="button" onClick={doDivide}>/</button>
          <button type="button" onClick={doClear}>Clear</button>
        </fieldset>
      </form>
      <table>
        <thead>
          <tr>
            <th>Id</th>
            <th>Op Name</th>
            <th>Op Value</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {history.map(entry => <tr key={entry.id}>
            <td>{entry.id}</td>
            <td>{entry.opName}</td>
            <td>{entry.opValue}</td>
            <td><button type="button" onClick={() => doDeleteEntry(entry.id)}>X</button></td>
          </tr>)}
        </tbody>
      </table>
    </>
  );


};
