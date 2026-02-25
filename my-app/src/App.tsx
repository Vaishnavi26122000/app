import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./components/home";
import { Dashboard } from "./pages/Dashboard"
import Navbar from "./pages/Navbar";
import About from "./pages/About";
import Footer from "./pages/Footer";

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
     <Route path="/dashboard" element={<Dashboard />} />
     <Route path="/navbar" element={<Navbar />} />
          <Route path="/about" element={<About />} />
                    <Route path="/footer" element={<Footer />} />




      </Routes>
    </BrowserRouter>
  );
};

export default App;
