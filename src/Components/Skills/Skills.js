import React, { useState } from 'react';
import './Skills.css';
import Icon from '../Common/Icons';

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  const skillCategories = [
    {
      id: 'frontend',
      title: 'Frontend Development',
      skills: [
        { name: 'React', icon: 'react' },
        { name: 'Redux', icon: 'redux' },
        { name: 'Redux Toolkit', icon: 'reduxtoolkit' },
        { name: 'HTML5', icon: 'html5' },
        { name: 'CSS3', icon: 'css3' },
        { name: 'Bootstrap', icon: 'bootstrap' },
        { name: 'Material UI', icon: 'mui' }
      ]
    },
    {
      id: 'backend',
      title: 'Backend & Systems',
      skills: [
        { name: 'C#', icon: 'c#' },
        { name: 'ASP.NET', icon: 'asp.net' },
        { name: 'Node.js', icon: 'node.js' },
        { name: 'Express', icon: 'express' },
        { name: 'Flask', icon: 'flask' },
        { name: 'REST API design', icon: 'rest api design' }
      ]
    },
    {
      id: 'agentic-ai',
      title: 'Generative & Agentic AI',
      skills: [
        { name: 'Large Language Models (LLMs)', icon: 'llms' },
        { name: 'Retrieval-Augmented Generation (RAG)', icon: 'rag' },
        { name: 'LangChain', icon: 'langchain' },
        { name: 'LangGraph', icon: 'langgraph' },
        { name: 'CrewAI', icon: 'crewai' },
        { name: 'Multi-Agent Systems', icon: 'multi-agent systems' },
        { name: 'LLM APIs', icon: 'llm apis' },
        { name: 'Generative AI', icon: 'generative ai' },
        { name: 'Agentic AI', icon: 'agentic ai' }
      ]
    },
    {
      id: 'data-ai',
      title: 'Data Science & Machine Learning',
      skills: [
        { name: 'Python', icon: 'python' },
        { name: 'PyTorch', icon: 'pytorch' },
        { name: 'TensorFlow', icon: 'tensorflow' },
        { name: 'Keras', icon: 'keras' },
        { name: 'Scikit-learn', icon: 'scikit-learn' },
        { name: 'Pandas', icon: 'pandas' },
        { name: 'YOLO', icon: 'yolo' },
        { name: 'Computer Vision (CV)', icon: 'cv' },
        { name: 'NLP', icon: 'nlp' }
      ]
    },
    {
      id: 'databases',
      title: 'Databases & Storage',
      skills: [
        { name: 'MongoDB', icon: 'mongodb' },
        { name: 'PostgreSQL', icon: 'postgresql' },
        { name: 'SQL', icon: 'sql' },
        { name: 'Firestore', icon: 'firestore' }
      ]
    }
  ];

  const categoriesFilter = [
    { id: 'all', label: 'All Stack' },
    { id: 'frontend', label: 'Frontend' },
    { id: 'backend', label: 'Backend' },
    { id: 'agentic-ai', label: 'Agentic & Gen AI' },
    { id: 'data-ai', label: 'Data & ML' },
    { id: 'databases', label: 'Databases' }
  ];

  const displayedCategories = activeCategory === 'all'
    ? skillCategories
    : skillCategories.filter(cat => cat.id === activeCategory);

  return (
    <section className="section-wrapper skills-section" id="Skills">
      <div className="section-container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-index">03</span>
          <h2 className="section-title">Skills & Technologies</h2>
          <p className="section-subtitle">
            Industry technologies, frameworks, and modern toolchains with zero progress bars—clean, production-proven capabilities.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="skills-filter-bar">
          {categoriesFilter.map((tab) => (
            <button
              key={tab.id}
              className={`skills-tab-btn font-mono ${activeCategory === tab.id ? 'active' : ''}`}
              onClick={() => setActiveCategory(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Grouped Skills Display */}
        <div className="skills-groups-container">
          {displayedCategories.map((group) => (
            <div className="skill-category-block" key={group.id}>
              <h3 className="skill-category-heading font-mono">{group.title}</h3>
              <div className="skills-badges-grid">
                {group.skills.map((skill, index) => (
                  <div className="skill-badge-card" key={index}>
                    <div className="skill-badge-icon">
                      <Icon name={skill.icon} size={24} />
                    </div>
                    <span className="skill-badge-name">{skill.name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
