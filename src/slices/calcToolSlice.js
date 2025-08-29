import { createSlice } from '@reduxjs/toolkit';

export const calcToolSlice = createSlice({
  name: 'calcTool',
  initialState: {
    history: [],
    errorMsg: ''
  },
  reducers: {
    add: (state, action) => {
      state.history.push({
        id: Math.max(...state.history.map(h => h.id),0) + 1,
        opName: 'add',
        opValue: action.payload,
      });
      state.errorMsg = '';
    },
    subtract: (state, action) => {
      state.history.push({
        id: Math.max(...state.history.map(h => h.id),0) + 1,
        opName: 'subtract',
        opValue: action.payload,
      });
      state.errorMsg = '';
    },
    multiply: (state, action) => {
      state.history.push({
        id: Math.max(...state.history.map(h => h.id),0) + 1,
        opName: 'multiply',
        opValue: action.payload,
      });
      state.errorMsg = '';
    },
    divide: (state, action) => {
      if(action.payload === 0)
        {
          state.errorMsg = 'cannot devide by 0';
          return;
        }
      state.history.push({
        id: Math.max(...state.history.map(h => h.id),0) + 1,
        opName: 'divide',
        opValue: action.payload,
      });
    },
    clear: (state) => {
      state.history.splice(0, state.history.length);
      state.result = 0;
    },
    deleteEntry: (state, action) => {
      const entryIndex = state.history.findIndex(entry => entry.id === action.payload);
      // Redux Toolkit prefers that we mutate the array instead of create a new one
      state.history.splice(entryIndex, 1);
      // Avoid the filter
      // state.history = state.history.filter(e => e.id !== action.payload);
    },
  },
});

export const { add, subtract, multiply, divide, clear, deleteEntry } = calcToolSlice.actions;

export const selectResult = state => {

  let result = 0;
  for (const entry of state.calcTool.history) {
    switch (entry.opName) {
      case 'add':
        result += entry.opValue;
        break;
      case 'subtract':
        result -= entry.opValue;
        break;
      case 'multiply':
        result *= entry.opValue;
        break;
      case 'divide':
        result /= entry.opValue;
        break;
      default:
        break;
    }
  }
  return result;
};

export const selectHistory = state => state.calcTool.history;
export const selectErrorMsg = state => state.calcTool.errorMsg;

export default calcToolSlice.reducer;

