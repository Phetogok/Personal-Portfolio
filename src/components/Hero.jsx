import React from "react";
import profilePic from "../assets/AI_Me2.png";

import About from "./About";
import Projects from "./Projects";
import Contact from "./Contact";
import TechStack from "./TechStack";

export default function Hero() {
  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <div className="text">
            <h1>
              Front-End React
              <br />
              Developer 👋{" "}
            </h1>
            <p>
              Hi, I'm Evidence Kwape. A passionate Front-End React
              <br /> Developer based in South Africa, Rustenburg.
            </p>
            <div className="socials">
              <a href="#">Github</a>
              <a href="#">Linkedin</a>
            </div>
          </div>
          <div>
            <img src={profilePic} alt="Profile" className="hero-img" />
          </div>
        </div>
      </section>
      <TechStack />
      <About />
      <Projects />
      <Contact />
    </>
  );
}
