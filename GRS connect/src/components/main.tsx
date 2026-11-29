import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";

import "./index.css";

import Horarios from "../components/Horarios.tsx";
import Servicos from "../components/Servicos.tsx";

const router = createBrowserRouter([
  { path: "/", element: <Servicos /> },
  { path: "/horarios", element: <Horarios /> },
  { path: "/servicos", element: <Servicos /> },
]);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
