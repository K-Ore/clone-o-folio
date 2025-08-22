import React from 'react';
import { Github, Calendar, Eye } from 'lucide-react';
import './LiveViewProjects.css';
import ShinyText from '../../components/common/ShinyText';

const LiveViewProjects = ({ projects }) => {
  return (
    <section className="projects-section live-projects-section">
      <h2 className="section-title">
        <ShinyText text="Live View Projects" speed={2} />
      </h2>
      <p className="section-description">
        <ShinyText text="Explore these fully deployed applications and their source code" speed={2} />
      </p>
      <div className="projects-grid">
        {projects.map((project) => (
          <div key={project.id} className="glass-card project-card live-project-card">
            <div className="project-content">
              <div className="project-header">
                <h3 className="project-title">
                  <ShinyText text={project.title} speed={2} />
                </h3>
                <div className="project-date">
                  <Calendar size={16} />
                  <span><ShinyText text={project.date ? project.date.toString() : "TBA"} speed={4} /></span>
                </div>
              </div>
              
              <p className="project-description">
                <ShinyText text={project.description} speed={2} />
              </p>
              
              <div className="project-technologies">
                {project.technologies.map((tech, techIndex) => (
                  <span key={techIndex} className="tech-tag live-tech-tag">
                    <ShinyText text={tech} speed={2} />
                  </span>
                ))}
              </div>
              
              <div className="project-actions">
                <div className="button-row">
                  {project.live && project.live.trim() && (
                    <a href={project.live} className="project-link live-view-link" target="_blank" rel="noopener noreferrer">
                      <Eye size={14} />
                      <span><ShinyText text="View Live" speed={4} /></span>
                    </a>
                  )}
                  
                  {project.github && (
                    <a href={project.github} className="project-link secondary-button" target="_blank" rel="noopener noreferrer">
                      <Github size={12} />
                      <span><ShinyText text="Code" speed={4} /></span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default LiveViewProjects;
