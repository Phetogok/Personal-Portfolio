import React from 'react';
import img from '../assets/women.jpg'
import chess from '../assets/chess.png'
import car from '../assets/car.png'
import lottery from '../assets/lottery.png'
import chatbot from '../assets/chatbot.jpg'
import person from '../assets/person.png'



const projects = [
  {
    title: 'Chess Tournament Application',
    description: 'Developed a Tournament Management System with user authentication, dashboard, member management, and calendar view using Django.',
    image: chess,
    github: 'https://github.com/Phetogok/Chess-Tournament-App-',
    demo: 'https://chess-tournament-app.onrender.com'
  },
  {
    title: 'Car Rental Management System',
    description: 'Developed a modern Admin Dashboard for a car rental business using React.js and TailwindCSS',
    image: car,
    github: 'https://github.com/Phetogok/Car-Rental-Management-System',
    demo: 'https://car-rental-2v5k.onrender.com'
  },
  {
    title: 'Al Lottery Predictor Application',
    description: 'A predictive tool that uses AI models and historical data to generate likely Powerball or Lotto number combinations',
    image: lottery,
    github: 'https://github.com/Phetogok/AI-Lottery-Predictor2',
    demo: 'https://ai-lottery-predictor2.onrender.com'
  },
  {
    title: 'AI ChatBot',
    description: 'In process please be patient',
    image: chatbot,
    github: 'https://github.com/yourname/tournament-system',
    demo: 'https://yourliveapp.com/tournament'
  },
  {
    title: 'Personal Portfolio Website',
    description: 'A responsive portfolio website to showcase my projects and skills, built with React and styled-components.',
    image: person,
    github: 'https://github.com/Phetogok/Personal-Portfolio',
    demo: 'https://yourliveapp.com/tournament'
  },
];

export default function Projects() {
  return (
    <section className="projects-section">
      <h2 className="projects-title">Projects</h2>
      <div className="projects-grid">
        {projects.map((project, index) => (
          <div key={index} className="project-card">
            <img src={project.image} alt={project.title} className="project-image" />
            <div className="project-content">
              <h3 className="project-title">{project.title}</h3>
              <p className="project-description">{project.description}</p>
              <div className="project-links">
                <a href={project.github} className="github" target="_blank" rel="noreferrer">GitHub</a>
                <a href={project.demo} target="_blank" rel="noreferrer">Live Demo</a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

