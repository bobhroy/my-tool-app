import { createSlice } from '@reduxjs/toolkit';

export const carToolSlice = createSlice({
  name: 'carTool',
  initialState: {
    editCarId: "-1",
  },
  reducers: {
    editCar: (state, action) => {
      state.editCarId = action.payload
    },
    cancelCar: (state) => {
      state.editCarId = "-1";
    },
  },
});

export const { editCar, cancelCar } = carToolSlice.actions;


export const selectEditCarId = state => state.carTool.editCarId;

export default carToolSlice.reducer;

