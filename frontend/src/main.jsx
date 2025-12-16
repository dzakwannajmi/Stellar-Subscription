import React from "react";
import ReactDOM from "react-dom/client";
import Auth from "./auth/Auth";
import "./index.css";
import Home from "../components/Home"; 

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Auth />
  </React.StrictMode>
);
