import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Internship from "./components/Internship";
import Resume from "./components/Resume";
import Certifications from "./components/Certifications";
import Contact from "./components/Contact";

function App() {
  const [dark, setDark] = useState(false);

  return (
    <div className={"font-sans scroll-smooth"}>
      <div className={"min-h-screen bg-white dark:bg-gray-900 text-black dark:text-white"}>
        <Navbar dark={dark} setDark={setDark} />
        <main className="pt-20">
          <Home />
          <About />
          <Skills />
          <Projects />
          <Internship />
          <Resume />
          <Certifications />
          <Contact />
        </main>
      </div>
    </div>
  );
}

export default App;
