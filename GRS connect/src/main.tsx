import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter } from "react-router"
import { RouterProvider } from "react-router/dom"

import './index.css'

import App from './App.tsx'
import Horarios from './Horarios.tsx'
import Servicos from './Servicos.tsx'
import Pesquisa from './Pesquisa.tsx'

const router = createBrowserRouter([
  { path: "/", element: <App /> },
  { path: "Horarios", element: <Horarios /> },
  { path: "Servicos", element: <Servicos />},
  { path: "Pesquisa", element: <Pesquisa />},
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />,
  </StrictMode>,
)