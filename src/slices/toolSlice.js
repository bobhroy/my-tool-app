import { createSlice } from '@reduxjs/toolkit';

export function createToolSlice(sliceName, initialItems = []) {

  const toolSlice = createSlice({
    name: sliceName,
    initialState: {
      items: initialItems,
    },
    reducers: {
      addItem: (state, action) => {
        state.items.push({
          ...action.payload,
          id: Math.max(...state.items.map(c => c.id), 0) + 1,
        });

      },
      deleteItem: (state, action) => {
        const itemIndex = state.items.findIndex(
          c => c.id === action.payload);
        if (itemIndex >= 0) {
          state.items.splice(itemIndex, 1);
        }
      },
    },
  });

  const { addItem, deleteItem } = toolSlice.actions;


  const selectItems = state => state[sliceName].items;

  return [
    sliceName, toolSlice.reducer, addItem, deleteItem, selectItems, 
  ];

}

