import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter } from "react-router"
import { RouterProvider } from "react-router/dom"

import './index.css'

import App from './App.tsx'
import Horarios from './components/Horarios.tsx'
import Servicos from './components/Servicos.tsx'
import Titulo from './components/Titulo.tsx'
import Pesquisa from './Pesquisa.tsx'

const router = createBrowserRouter([
  { path: "/", element: <App /> },
  { path: "/horarios", element: <Horarios /> },
  { path: "/servicos", element: <Servicos /> },
  { path: "/pesquisa", element: <Pesquisa /> },
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)