import React from 'react';
import './Experience.css';
import Icon from '../Common/Icons';

const Experience = () => {
  const workExperience = [
    {
      role: 'Dotnet Developer',
      company: 'CECIPL',
      location: 'Chennai, India',
      period: 'Nov 2025 – Present',
      current: true,
      description: 'Architecting and developing scalable enterprise backend services, microservices, and REST APIs using C# and ASP.NET. Designing reliable database integrations and collaborating with engineering teams on cloud infrastructure.',
      highlights: [
        'Enterprise backend architecture & API engineering with C# and ASP.NET',
        'Database design, query optimization, and secure API gateways',
        'System reliability, automated testing, and CI/CD pipelines'
      ]
    },
    {
      role: 'Associate Developer',
      company: 'Rayspike Pvt Ltd',
      location: 'Bengaluru, India',
      period: 'Aug 2023 – Oct 2025',
      current: false,
      description: 'Developed modern full-stack web solutions and dynamic user interfaces using React, Node.js, and SQL/NoSQL databases. Collaborated on feature development, API integrations, and frontend optimization.',
      highlights: [
        'Full-stack web application development with React and Node.js',
        'RESTful API integrations and state management workflows',
        'Performance optimization and cross-browser responsive interfaces'
      ]
    }
  ];

  const educationList = [
    {
      degree: 'Bachelor’s Degree (B.E - Mechanical)',
      institution: 'Velammal College of Engineering and Technology',
      location: 'Madurai / Tamil Nadu, India',
      period: '2015 – 2019',
      type: 'Degree',
      description: 'Built strong foundations in engineering mathematics, analytical problem solving, thermodynamics, and system design principles.'
    },
    {
      degree: 'Full Stack Development (MERN)',
      institution: 'GUVI Geek Networks',
      location: 'Online / Chennai, India',
      period: '2022 – 2023',
      type: 'Certification',
      description: 'Comprehensive industry certification covering full-stack web engineering, MongoDB, Express.js, React.js, Node.js, data structures, algorithms, and REST API design.'
    }
  ];

  return (
    <section className="section-wrapper experience-section" id="Experience">
      <div className="section-container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-index">04</span>
          <h2 className="section-title">Experience & Education</h2>
          <p className="section-subtitle">
            Professional track record in enterprise software engineering alongside academic credentials and specialized certifications.
          </p>
        </div>

        {/* 2-column Split: Experience & Education */}
        <div className="experience-education-grid">
          {/* Left Column: Work Experience */}
          <div className="timeline-column">
            <div className="column-title-row">
              <div className="column-title-icon">
                <Icon name="briefcase" size={18} color="var(--color-accent)" />
              </div>
              <h3 className="column-title">Work Experience</h3>
            </div>

            <div className="timeline-list">
              {workExperience.map((item, idx) => (
                <div className="timeline-card" key={idx}>
                  <div className="timeline-card-header">
                    <div className="timeline-role-info">
                      <h4 className="timeline-role">{item.role}</h4>
                      <span className="timeline-company">
                        {item.company} · <span className="timeline-location">{item.location}</span>
                      </span>
                    </div>
                    <div className="timeline-period-badge font-mono">
                      {item.current && <span className="current-dot"></span>}
                      {item.period}
                    </div>
                  </div>

                  <p className="timeline-desc">{item.description}</p>

                  <ul className="timeline-highlights">
                    {item.highlights.map((h, hIdx) => (
                      <li key={hIdx} className="timeline-highlight-item">
                        <span className="highlight-bullet">•</span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Education & Certification */}
          <div className="timeline-column">
            <div className="column-title-row">
              <div className="column-title-icon">
                <Icon name="graduationcap" size={18} color="var(--color-accent)" />
              </div>
              <h3 className="column-title">Education & Certifications</h3>
            </div>

            <div className="timeline-list">
              {educationList.map((item, idx) => (
                <div className="timeline-card" key={idx}>
                  <div className="timeline-card-header">
                    <div className="timeline-role-info">
                      <div className="degree-type-row">
                        <h4 className="timeline-role">{item.degree}</h4>
                        <span className="type-pill font-mono">{item.type}</span>
                      </div>
                      <span className="timeline-company">
                        {item.institution} · <span className="timeline-location">{item.location}</span>
                      </span>
                    </div>
                    <div className="timeline-period-badge font-mono">
                      {item.period}
                    </div>
                  </div>

                  <p className="timeline-desc">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
