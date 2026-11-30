import React from 'react';
import './Services.css';
import Icon from '../Common/Icons';

const Services = () => {
  const servicesList = [
    {
      id: 'fullstack',
      icon: 'globe',
      title: 'Full-Stack Web Development',
      description: 'Building end-to-end, responsive web platforms and dynamic single-page applications with clean component architecture.',
      features: [
        'React & Redux Toolkit architecture',
        'Responsive layouts (MUI, Bootstrap, CSS3)',
        'Component reusability & state management',
        'Frontend optimization & web vitals'
      ]
    },
    {
      id: 'agentic-ai',
      icon: 'sparkles',
      title: 'Generative & Agentic AI Solutions',
      description: 'Designing autonomous multi-agent systems, RAG pipelines, and intelligent automation powered by modern LLMs.',
      features: [
        'Multi-agent systems (CrewAI & LangGraph)',
        'Retrieval-Augmented Generation (RAG)',
        'LangChain workflow automation & custom tools',
        'LLM API integrations (OpenAI, Gemini, Anthropic)'
      ]
    },
    {
      id: 'backend',
      icon: 'server',
      title: 'Backend & REST API Architecture',
      description: 'Developing resilient, secure enterprise services and microservices engineered for high throughput and reliability.',
      features: [
        'C# & ASP.NET Core enterprise APIs',
        'Node.js & Express.js microservices',
        'RESTful API design & schema validation',
        'JWT authentication & secure middleware'
      ]
    },
    {
      id: 'database-ml',
      icon: 'database',
      title: 'Database & Data / ML Engineering',
      description: 'Designing optimized relational and document databases paired with applied computer vision and machine learning models.',
      features: [
        'MongoDB, PostgreSQL & SQL optimization',
        'Firestore & cloud database integrations',
        'Computer Vision (YOLO, OpenCV) & NLP',
        'Data pipelines with Python, Pandas & PyTorch'
      ]
    }
  ];

  return (
    <section className="section-wrapper services-section" id="Services">
      <div className="section-container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-index">02</span>
          <h2 className="section-title">Services</h2>
          <p className="section-subtitle">
            High-impact technical services across full-stack development, agentic AI systems, enterprise .NET backends, and data architecture.
          </p>
        </div>

        {/* 4-card Grid */}
        <div className="services-grid">
          {servicesList.map((service) => (
            <div className="service-card" key={service.id}>
              <div className="service-icon-box">
                <Icon name={service.icon} size={20} color="var(--color-accent)" />
              </div>
              <h3 className="service-card-title">{service.title}</h3>
              <p className="service-card-desc">{service.description}</p>
              
              <ul className="service-feature-list">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="service-feature-item">
                    <span className="feature-check-icon">
                      <Icon name="check" size={13} color="var(--color-accent)" />
                    </span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
