
import { useState, useCallback } from "react";


export const useCalcToolStore = () => {

  // application state - is state the impacts the whole application
  // the whole calculator regardless of the size or complexity of the
  // component has a single result state
  // application state is often called a "store"
  const [appState, setAppState] = useState(
    { result: 0 });

  // add (action)
  const add = useCallback((num) => {
    // update the state (reducer)
    setAppState({
      ...appState,
      result: appState.result + num,
    });
  }, [appState]);

  // subtract (action)
  const subtract = useCallback((num) => {
    // update the state (reducer)
    setAppState({
      ...appState,
      result: appState.result - num,
    });
  }, [appState]);

  // selector is a function that selects property(s) off the state
  // and returns it or transforms it and returns it
  const selectResult = useCallback(() => appState.result, [appState]);

  return { result: selectResult(appState), add, subtract };

};