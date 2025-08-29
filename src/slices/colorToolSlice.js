import { createSlice } from '@reduxjs/toolkit';

export const colorToolSlice = createSlice({
  name: 'colorTool',
  initialState: {
    colors: [
      { id:1, name: 'red', hexcode: 'ff0000' },
      { id:2, name: 'green', hexcode: '00ff00' },
      { id:3, name: 'blue', hexcode: '0000ff' },
    ],
  },
  reducers: {
    addColor: (state, action) => {

      // setColors([
      //   ...colors, // copy the original array into the new array
      //   {
      //     ...newColor, // copy the properties of the newColor object
      //     // get the max id in the colors list, then add 1 to it
      //     id: Math.max(...colors.map(c => c.id), 0) + 1,
      //   }
      // ]);

      // // making of copy because I will not mutate the action payload
      // const newColor = {
      //   // do not mutate the action payload
      //   ...action.payload,
      //   id: Math.max(...state.colors.map(c => c.id), 0) + 1,
      // };

      // // mutation of the state because Redux Toolkit uses immer library
      // state.colors.push(newColor);

      state.colors.push({
        ...action.payload,
        id: Math.max(...state.colors.map(c => c.id), 0) + 1,
      });

    },
    deleteColor: (state, action) => {

      // const deleteColor = (colorId) => {
      //   setColors(colors.filter(c => c.id !== colorId));
      // };

      const colorIndex = state.colors.findIndex(
        c => c.id === action.payload);

      if (colorIndex >= 0) {
        state.colors.splice(colorIndex, 1);
      }
    },
  },
});

export const { addColor, deleteColor } = colorToolSlice.actions;


export const selectColors = state => state.colorTool.colors;

export default colorToolSlice.reducer;

