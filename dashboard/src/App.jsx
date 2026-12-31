
import React from "react";
import { BrowserRouter } from "react-router-dom";
import Dashboard from "./components/Dashboard.jsx";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Dashboard />
    </BrowserRouter>
  );
}

export default App;