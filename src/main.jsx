import React from 'react'
import ReactDOM from 'react-dom/client'

import { Provider } from 'react-redux'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'

import { store } from './store.js'
import App from './App.jsx'

import { ColorTool } from './components/ColorTool.jsx'
import { CarTool } from './components/CarTool.jsx'
import { CalcTool } from './components/CalcTool.jsx'

const router = createBrowserRouter([
  {
    path: '/',
    element: <App/>,
    children: [
      { path: '', index: true, element: <div>Home</div>}, // http://localhost:5173/ -> Home        
      { path: 'color-tool', index: true, element: <ColorTool/>}, // http://localhost:5173/color-tool -> Color Tool
      { path: 'car-tool', index: true, element: <CarTool/>}, // http://localhost:5173/car-tool -> Car Tool
      { path: 'calc-tool', index: true, element: <CalcTool/>}, // http://localhost:5173/calc-tool -> Calc Tool
    ],
  },
]);

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Provider store={store}>
      <RouterProvider router={router} />
    </Provider>
  </React.StrictMode>,
)
