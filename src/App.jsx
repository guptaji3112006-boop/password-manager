import { useState } from "react";

import "./App.css";
import Navbar from "./components/navbar";
import Hero from "./components/Hero";
import Footer from "./components/footer";
function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <Hero/>
      <Footer/>
    </div>
  );
}

export default App;
