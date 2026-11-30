import React from 'react';
import './About.css';
import kavinPhoto from '../Image/K.jpg';
import Icon from '../Common/Icons';

const About = () => {
  const resumeUrl = "https://drive.google.com/file/d/16MnmtFf6HQFvDSxVs324ompLVcRVETdR/view?usp=sharing";

  return (
    <section className="section-wrapper about-section" id="About">
      <div className="section-container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-index">01</span>
          <h2 className="section-title">About</h2>
        </div>

        {/* Top Bio & Highlights Split (inspired by reference website) */}
        <div className="about-grid">
          {/* Left Column: Identity Row, Bio, Resume Link */}
          <div className="about-bio-col">
            <div className="about-identity-row">
              <div className="about-avatar-wrapper">
                <img src={kavinPhoto} alt="Kavinkumar R" className="about-avatar-img" />
              </div>
              <div className="about-identity-meta">
                <h3 className="about-name">Kavinkumar K</h3>
                <span className="about-role-location font-mono">
                  Dotnet Developer & AI Engineer · Dindigul / Chennai, India
                </span>
              </div>
            </div>

            <div className="about-prose">
              <p>
                I am a software engineer focused on architecting resilient backend systems, building modern full-stack web applications, ML , DL and engineering state-of-the-art Generative & Agentic AI solutions. Having developed full-stack web platforms from the ground up, I grew fascinated by the scalable distributed systems, high-throughput APIs, and autonomous agent architectures that power modern engineering.
              </p>
              <p>
                Currently working as a <strong>Dotnet Developer at CECIPL</strong>, I engineer high-reliability enterprise backend services, microservices, Machine Learning, Deep Learning solutions, and REST APIs using C# and ASP.NET. Concurrently, I develop advanced AI workflows—integrating Large Language Models (LLMs), Retrieval-Augmented Generation (RAG), and multi-agent coordination frameworks including CrewAI and LangGraph.
              </p>
            </div>

            <div className="about-actions">
              <a
                href={resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="about-resume-link"
              >
                <Icon name="document" size={17} />
                <span>View full résumé</span>
                <Icon name="externallink" size={14} />
              </a>
            </div>
          </div>

          {/* Right Column: Key Focus Areas / Tech Pillars */}
          <div className="about-pillars-col">
            <div className="about-pillar-group">
              <span className="pillar-label font-mono">Backend & Systems</span>
              <div className="pillar-tags">
                <span className="pillar-tag">C#</span>
                <span className="pillar-tag">ASP.NET</span>
                <span className="pillar-tag">Node.js</span>
                <span className="pillar-tag">Express</span>
                <span className="pillar-tag">REST APIs</span>
              </div>
            </div>

            <div className="about-pillar-group">
              <span className="pillar-label font-mono">Generative & Agentic AI</span>
              <div className="pillar-tags">
                <span className="pillar-tag">LLMs</span>
                <span className="pillar-tag">RAG</span>
                <span className="pillar-tag">LangChain</span>
                <span className="pillar-tag">LangGraph</span>
                <span className="pillar-tag">CrewAI</span>
                <span className="pillar-tag">Multi-Agent</span>
              </div>
            </div>
     <div className="about-pillar-group">
              <span className="pillar-label font-mono">Generative & Agentic AI</span>
              <div className="pillar-tags">
                <span className="pillar-tag">LLMs</span>
                <span className="pillar-tag">RAG</span>
                <span className="pillar-tag">LangChain</span>
                <span className="pillar-tag">LangGraph</span>
                <span className="pillar-tag">CrewAI</span>
                <span className="pillar-tag">Multi-Agent</span>
              </div>
            </div>

            <div className="about-pillar-group">
              <span className="pillar-label font-mono">ML & DL</span>
              <div className="pillar-tags">
                <span className="pillar-tag">PyTorch</span>
                <span className="pillar-tag">TensorFlow</span>
                <span className="pillar-tag">Scikit-learn</span>
                <span className="pillar-tag">Keras</span>
                <span className="pillar-tag">OpenCV</span>
                <span className="pillar-tag">NLTK</span>
              </div>
            </div>

            <div className="about-pillar-group">
              <span className="pillar-label font-mono">Databases & Cloud</span>
              <div className="pillar-tags">
                <span className="pillar-tag">PostgreSQL</span>
                <span className="pillar-tag">MongoDB</span>
                <span className="pillar-tag">SQL</span>
                <span className="pillar-tag">Firestore</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
