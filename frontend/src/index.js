import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { MyContextProvider } from "./Context/MyContext";
import "./index.css";
import { ProjectRoutes } from "./ProjectRoutes/ProjectRoutes";
import "./responsive.css";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <MyContextProvider>
        <ProjectRoutes />
      </MyContextProvider>
    </BrowserRouter>
  </React.StrictMode>
);
