import React from "react";
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaSass, FaPython, FaNodeJs, FaBootstrap,  } from "react-icons/fa";

export default function TechStack() {
  return (
    <>
      <div className="tech-stack">
        <h2>Tech Stack</h2>
        <div className="icons">
          <FaHtml5 />
          <FaCss3Alt />
          <FaJs />
          <FaReact />
          <FaSass />
          <FaPython/>
          <FaBootstrap/>
        </div>
      </div>
    </>
  );
}
