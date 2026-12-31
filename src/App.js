import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import LoveLogin from "./pages/LoveLogin";
import LoveMessage from "./pages/LoveMessage";

function App() {
  return (
    <BrowserRouter basename="/newyear">
      <Routes>
        <Route path="/" element={<LoveLogin />} />
        <Route path="/love-message" element={<LoveMessage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;