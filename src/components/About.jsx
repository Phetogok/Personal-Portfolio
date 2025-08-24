import React from "react";
import aboutImg from "../assets/black2.jpg"; // Add your image to the assets folder


export default function About() {
  return (
    <section className="about-section">
      <div className="about-left">
        <img src={aboutImg} alt="Workspace" />
      </div>
      <div className="about-right">
        <h4>About Me</h4>
        <h3>
          A dedicated Front-End Developer<br/>based in North West, South Africa.
        </h3>
        <p>
          Skilled in HTML, CSS, JavaScript, React, Tailwind, and Bootstrap, I bring clean code, intuitive interfaces, and cutting-edge tools into every project.
        </p>
        <p>
          I pride myself on collaborating with cross-functional teams to craft high-performing web applications that not only work, but wow.
        </p>
      </div>
    </section>
  );
}
