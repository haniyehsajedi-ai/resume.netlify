import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Home from "./assets/ComponentHome";
import About from "./assets/Component/About";
import SelectTemplate from "./assets/Component/SelectTemplate";
import CreatTemplate from "./assets/Component/CreatTemplate";

const router = createBrowserRouter([
  {
    path: "/",
    Component: Home,
  },
  {
    path: "/about",
    Component: About,
  },
  {
    path: "/select",
    Component: SelectTemplate,
  },
  {
    path: "/creat",
    Component: CreatTemplate,
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />,
  </StrictMode>,
);
