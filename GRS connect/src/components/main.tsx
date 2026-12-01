import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";

import "./index.css";

import Horarios from "../components/Horarios.tsx";
import Servicos from "../components/Servicos.tsx";
import Layout from "../components/Layout.tsx";
import Inicio from "../components/Inicio.tsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Inicio /> },
      { path: "horarios", element: <Horarios /> },
      { path: "servicos", element: <Servicos /> },
    ],
  },
]);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
