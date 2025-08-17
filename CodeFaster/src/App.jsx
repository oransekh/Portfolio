import React, { useEffect } from "react";
import Header from "./components/Header";
import { useState } from "react";
import Hero from "./components/Hero";
import TruestBy from "./components/TruestBy";
import Sarvices from "./components/Sarvices";
import OurWork from "./components/OurWork";
import Team from "./components/Team";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
const App = () => {
  const [Theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme) {
      return savedTheme; // If saved in localStorage, use it
    }
    const prefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)"
    ).matches;
    return prefersDark ? "dark" : "light"; // Otherwise check system
  });

  return (
    <main className="dark:bg-black relative">
      <Header Theme={Theme} setTheme={setTheme} />
      <Hero />
      <TruestBy />
      <Sarvices />
      <OurWork />
      <Team />
      <Contact />
      <Footer Theme={Theme} />
    </main>
  );
};

export default App;
