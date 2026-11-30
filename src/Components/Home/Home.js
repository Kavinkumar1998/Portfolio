import React, { useState } from 'react';
import './Home.css';
import { Link } from 'react-scroll';
import Icon from '../Common/Icons';

const Home = () => {
  const [activeTab, setActiveTab] = useState('whoami');

  const resumeUrl = "https://drive.google.com/file/d/16MnmtFf6HQFvDSxVs324ompLVcRVETdR/view?usp=sharing";

  return (
    <section className="hero-section" id="Home">
      <div className="hero-container">
        {/* Main 2-column split */}
        <div className="hero-main-grid">
          {/* Left Column: Intro & Headline */}
          <div className="hero-left">
            <div className="hero-status-pill">
              <span className="status-indicator-dot"></span>
              <span className="status-text font-mono">Kavinkumar K · Dindigul / Chennai, India</span>
            </div>

            <h1 className="hero-headline">
              Full Stack & <br />
              <span className="hero-headline-accent">AI Engineer</span>
            </h1>

            <p className="hero-bio">
              Building software across enterprise backend systems (.NET, Node.js), modern web applications, Machine Learning, Deep Learning and autonomous AI engineering (LLMs, Agentic AI, RAG). Currently Dotnet Developer at CECIPL.
            </p>

            <div className="hero-cta-group">
              <Link to="Projects" smooth={true} offset={-70} duration={500} className="btn-primary">
                <span>View projects</span>
                <Icon name="arrowright" size={16} />
              </Link>

              <Link to="Contact" smooth={true} offset={-70} duration={500} className="btn-secondary">
                <span>Get in touch</span>
              </Link>

              <a
                href={resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-accent"
              >
                <span>Download CV</span>
                <Icon name="document" size={15} />
              </a>
            </div>

            <div className="hero-social-row">
              <a
                href="https://github.com/Kavinkumar1998"
                target="_blank"
                rel="noopener noreferrer"
                className="hero-social-link"
                title="GitHub"
              >
                <Icon name="github" size={18} />
                <span>GitHub</span>
              </a>

              <a
                href="https://www.linkedin.com/in/kavinkumar-dev/"
                target="_blank"
                rel="noopener noreferrer"
                className="hero-social-link"
                title="LinkedIn"
              >
                <Icon name="linkedin" size={18} />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Terminal Card */}
          <div className="hero-right">
            <div className="terminal-card">
              {/* Terminal Header */}
              <div className="terminal-header">
                <div className="terminal-window-controls">
                  <span className="control-dot close"></span>
                  <span className="control-dot minimize"></span>
                  <span className="control-dot maximize"></span>
                </div>

                <div className="terminal-title font-mono">Kavin Kumar</div>

                <div className="terminal-tabs">
                  <button
                    className={`terminal-tab-btn font-mono ${activeTab === 'whoami' ? 'active' : ''}`}
                    onClick={() => setActiveTab('whoami')}
                  >
                    whoami
                  </button>
                  <button
                    className={`terminal-tab-btn font-mono ${activeTab === 'stack' ? 'active' : ''}`}
                    onClick={() => setActiveTab('stack')}
                  >
                    stack
                  </button>
                  <button
                    className={`terminal-tab-btn font-mono ${activeTab === 'shipped' ? 'active' : ''}`}
                    onClick={() => setActiveTab('shipped')}
                  >
                    shipped
                  </button>
                </div>
              </div>

              {/* Terminal Body */}
              <div className="terminal-body font-mono">
                {activeTab === 'whoami' && (
                  <div className="terminal-content-view">
                    <div className="terminal-prompt-line">
                      <span className="prompt-dollar">$</span> whoami
                    </div>
                    <div className="terminal-output-primary">Kavinkumar K · Full Stack & AI Engineer</div>
                    <div className="terminal-spec-line">
                      <span className="spec-label">role:</span>
                      <span className="spec-val">Dotnet Developer @ CECIPL</span>
                    </div>
                    <div className="terminal-spec-line">
                      <span className="spec-label">experience:</span>
                      <span className="spec-val">Ex-Associate Developer @ Rayspike</span>
                    </div>
                    <div className="terminal-spec-line">
                      <span className="spec-label">location:</span>
                      <span className="spec-val">Dindigul / Chennai, India</span>
                    </div>
                    <div className="terminal-spec-line">
                      <span className="spec-label">focus:</span>
                      <span className="spec-val">MERN, .NET, ML, DL, Agentic AI, RAG, Full Stack & Cloud</span>
                    </div>
                  </div>
                )}

                {activeTab === 'stack' && (
                  <div className="terminal-content-view">
                    <div className="terminal-prompt-line">
                      <span className="prompt-dollar">$</span> kavin --stack
                    </div>
                    <div className="terminal-spec-line">
                      <span className="spec-label">backend:</span>
                      <span className="spec-val">C#, ASP.NET, Node.js, Express, Flask</span>
                    </div>
                    <div className="terminal-spec-line">
                      <span className="spec-label">ai/agentic:</span>
                      <span className="spec-val">CrewAI, LangGraph, LangChain, RAG, LLM APIs</span>
                    </div>
                    <div className="terminal-spec-line">
                      <span className="spec-label">data/ml:</span>
                      <span className="spec-val">Python, Sklearn, PyTorch, TensorFlow, YOLO, CV, NLP</span>
                    </div>
                    <div className="terminal-spec-line">
                      <span className="spec-label">database:</span>
                      <span className="spec-val">MongoDB, PostgreSQL, SQL, Firestore</span>
                    </div>
                    <div className="terminal-spec-line">
                      <span className="spec-label">frontend:</span>
                      <span className="spec-val">React, Redux Toolkit, HTML5, CSS3, MUI</span>
                    </div>
                  </div>
                )}

                {activeTab === 'shipped' && (
                  <div className="terminal-content-view">
                    <div className="terminal-prompt-line">
                      <span className="prompt-dollar">$</span> kavin --shipped
                    </div>
                    <div className="terminal-spec-line">
                      <span className="spec-bracket">[backend]</span>
                      <span className="spec-val">Enterprise .NET APIs & microservices</span>
                    </div>
                    <div className="terminal-spec-line">
                      <span className="spec-bracket">[agentic]</span>
                      <span className="spec-val">Multi-agent systems & RAG workflows</span>
                    </div>
                    <div className="terminal-spec-line">
                      <span className="spec-bracket">[web]</span>
                      <span className="spec-val">Production React & MERN web apps</span>
                    </div>
                    <div className="terminal-spec-line">
                      <span className="spec-bracket">[database]</span>
                      <span className="spec-val">Optimized SQL & NoSQL architectures</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Featured Projects Preview Strip */}
        <div className="hero-featured-strip">
          <Link to="Projects" smooth={true} offset={-70} duration={500} className="featured-strip-item">
            <span className="featured-item-title">
              Bulk Mail Tool <span className="featured-arrow">→</span>
            </span>
            <span className="featured-item-desc">High-scale email marketing automation platform</span>
          </Link>

          <Link to="Projects" smooth={true} offset={-70} duration={500} className="featured-strip-item">
            <span className="featured-item-title">
              E-Commerce Store <span className="featured-arrow">→</span>
            </span>
            <span className="featured-item-desc">Full-stack React & Node.js commerce solution</span>
          </Link>

          <Link to="Projects" smooth={true} offset={-70} duration={500} className="featured-strip-item">
            <span className="featured-item-title">
              CRM Management <span className="featured-arrow">→</span>
            </span>
            <span className="featured-item-desc">Lead tracking, real-time analytics & reporting</span>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Home;
