import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import TechStack from "./components/TechStack";

import AvaBakes from "./pages/AvaBakes";


function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <TechStack />
      <Projects />
      <Contact />
    </>
  );
}


export default function App() {
  return (
    <BrowserRouter>

      <Routes>

        {/* Main Portfolio */}
        <Route path="/" element={<Home />} />


        {/* Project Detail Pages */}
        <Route 
          path="/projects/ava-bakes" 
          element={<AvaBakes />} 
        />

      </Routes>

    </BrowserRouter>
  );
}