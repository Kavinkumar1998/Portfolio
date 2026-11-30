import React from 'react';
import './Projects.css';
import Bulkmail from './images/bulkmail.jpg';
import Phonecart from './images/phone kart.jpg';
import Movieapp from './images/movie app.jpg';
import CRM from './images/crm.jpg';
import Icon from '../Common/Icons';

const Projects = () => {
  // Existing project content left completely intact as requested
  const projects = [
    {
      id: "Bulk Mail Tool",
      title: "Bulk Mail Tool",
      category: "Full Stack Web App",
      description: "A comprehensive email marketing platform built with React and Node.js, enabling users to send bulk emails efficiently with template management and analytics.",
      imgSrc: Bulkmail,
      frontEndSource: "https://github.com/Kavinkumar1998/Bulkemailtool-frontend",
      live: "https://bulkemailtool.netlify.app/",
      backEndSource: "https://github.com/Kavinkumar1998/Bulkemailtool-backend",
      stack: ["React", "Node.js", "Express", "MongoDB"]
    },
    {
      id: "Phone-cart",
      title: "E-Commerce Phone Store",
      category: "E-Commerce",
      description: "Full-featured e-commerce application with shopping cart, user authentication, and payment integration. Built with React, Node.js, and MongoDB.",
      imgSrc: Phonecart,
      frontEndSource: "https://github.com/Kavinkumar1998/Deployment-practice-frontend",
      live: "https://phonecart-app.netlify.app/",
      backEndSource: "https://github.com/Kavinkumar1998/Deployment-practice",
      stack: ["React", "Redux", "Node.js", "MongoDB"]
    },
    {
      id: "movie-app",
      title: "Movie Discovery App",
      category: "Web Application",
      description: "Interactive movie browsing application with user authentication, password reset functionality, and personalized movie recommendations.",
      imgSrc: Movieapp,
      frontEndSource: "https://github.com/Kavinkumar1998/Passwordresetflow",
      live: "https://passwordresetmovieapp.netlify.app/",
      backEndSource: "https://github.com/Kavinkumar1998/Passwordrestflow-backend",
      stack: ["React", "JWT Auth", "REST API", "CSS3"]
    },
    {
      id: "CRM",
      title: "CRM Management System",
      category: "Enterprise System",
      description: "Customer Relationship Management system for tracking leads, managing contacts. Features real-time updates and comprehensive reporting.",
      imgSrc: CRM,
      frontEndSource: "https://github.com/Kavinkumar1998/Webcode-frontend",
      live: "https://crmmangementapp.netlify.app/",
      backEndSource: "https://github.com/Kavinkumar1998/wecodeBackend",
      stack: ["React", "Node.js", "Express", "Analytics"]
    },
  ];

  const openLink = (link) => {
    window.open(link, "_blank", "noopener,noreferrer");
  };

  return (
    <section className="section-wrapper projects-section" id="Projects">
      <div className="section-container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-index">05</span>
          <h2 className="section-title">Projects</h2>
          <p className="section-subtitle">
            Here are some of my recent projects showcasing my skills in full-stack development, modern frameworks, and best practices. Each project demonstrates problem-solving abilities and attention to detail.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="projects-cards-grid">
          {projects.map((project) => (
            <div className="project-card" key={project.id}>
              {/* Image Container */}
              <div className="project-image-container">
                <img
                  className="project-cover-img"
                  src={project.imgSrc}
                  alt={project.title}
                  loading="lazy"
                />
                <span className="project-category-tag font-mono">
                  {project.category}
                </span>
              </div>

              {/* Card Body */}
              <div className="project-card-body">
                <h3 className="project-card-title">{project.title}</h3>
                <p className="project-card-desc">{project.description}</p>

                {/* Stack Pills */}
                <div className="project-stack-pills">
                  {project.stack.map((tech, idx) => (
                    <span key={idx} className="project-tech-pill font-mono">
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="project-card-buttons">
                  {project.frontEndSource && (
                    <button
                      className="project-action-btn"
                      onClick={() => openLink(project.frontEndSource)}
                      title="Frontend Source Code"
                    >
                      <Icon name="github" size={14} />
                      <span>Frontend</span>
                    </button>
                  )}

                  {project.live && (
                    <button
                      className="project-action-btn live"
                      onClick={() => openLink(project.live)}
                      title="Live Application Demo"
                    >
                      <Icon name="externallink" size={14} />
                      <span>Live Demo</span>
                    </button>
                  )}

                  {project.backEndSource && (
                    <button
                      className="project-action-btn"
                      onClick={() => openLink(project.backEndSource)}
                      title="Backend Source Code"
                    >
                      <Icon name="server" size={14} />
                      <span>Backend</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
