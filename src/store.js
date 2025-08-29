// Importing necessary functions from redux toolkit
import { configureStore } from "@reduxjs/toolkit";
import { setupListeners } from "@reduxjs/toolkit/query";

// Importing reducers from different slices
import calcToolReducer  from './slices/calcToolSlice';
import carToolReducer  from './slices/carToolSlice';

// Importing API related to color tool
import { colorToolApi } from "./api/colorToolApi";
import { carToolApi } from "./api/carToolApi";

// Configuring the store
export const store = configureStore({
  // Adding reducers to the store
  reducer: {
    calcTool: calcToolReducer,
    carTool: carToolReducer,
    // Adding reducer from color tool API
    [colorToolApi.reducerPath]: colorToolApi.reducer,
    [carToolApi.reducerPath]: carToolApi.reducer,
  },
  // Adding middleware to the store
  middleware: (getDefaultMiddleware) => {
    // Concatenating color tool API middleware to the default middleware
    return getDefaultMiddleware()
      .concat(colorToolApi.middleware)
      .concat(carToolApi.middleware);
  },
});

// Setting up listeners for the store
setupListeners(store.dispatch);