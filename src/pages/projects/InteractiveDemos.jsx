import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Play, Clock, Star } from 'lucide-react';
import ShinyText from '../../components/common/ShinyText';
import './InteractiveDemo.css';

const InteractiveDemo = ({ projects }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [radius, setRadius] = useState(280);

  // Add upcoming project to the carousel
  const upcomingProject = {
    id: 'upcoming',
    title: "AI-Powered Code Assistant",
    description: "An intelligent coding companion that helps developers write better code with AI-powered suggestions, real-time debugging, and smart refactoring capabilities.",
    technologies: ["React", "AI/ML", "TypeScript", "Node.js", "Python"],
    date: "Q2 2025",
    hasDemo: true,
    isUpcoming: true
  };

  const allProjects = [...projects, upcomingProject];

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 480) setRadius(120);
      else if (window.innerWidth < 768) setRadius(180);
      else if (window.innerWidth < 1024) setRadius(250);
      else setRadius(280);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const goToNext = useCallback(() => {
    setCurrentIndex(prevIndex => (prevIndex === allProjects.length - 1 ? 0 : prevIndex + 1));
  }, [allProjects.length]);

  const goToSlide = (index) => setCurrentIndex(index);

  useEffect(() => {
    if (isHovered) return;
    const interval = setInterval(goToNext, 5000);
    return () => clearInterval(interval);
  }, [isHovered, goToNext]);

  const getSlidePosition = (index, currentIndex, totalSlides) => {
    const distance = index - currentIndex;
    if (distance > totalSlides / 2) return distance - totalSlides;
    if (distance < -totalSlides / 2) return distance + totalSlides;
    return distance;
  };

  const getSlideStyle = (position) => {
    const angle = (360 / allProjects.length) * position;
    if (position === 0) {
      return { 
        transform: `translateZ(0) scale(1.1)`, 
        zIndex: 10, 
        opacity: 1, 
        filter: 'blur(0px)' 
      };
    }
    if (Math.abs(position) === 1) {
      const translateX = position > 0 ? radius : -radius;
      return { 
        transform: `translateX(${translateX}px) translateZ(-150px) rotateY(${-angle * 0.4}deg) scale(0.9)`, 
        zIndex: 5, 
        opacity: 0.6, 
        filter: 'blur(3px)' 
      };
    }
    return { 
      transform: `translateZ(-300px) scale(0.7)`, 
      zIndex: 1, 
      opacity: 0.3, 
      filter: 'blur(5px)' 
    };
  };

  return (
    <section className="projects-section demo-projects-section">
      <h2 className="section-title">
        <ShinyText text="Interactive Demos" speed={2} />
      </h2>
      <p className="section-description">
        <ShinyText text="Try out these interactive applications directly in your browser" speed={2} />
      </p>
      
      <div 
        className="demo-carousel-container" 
        onMouseEnter={() => setIsHovered(true)} 
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className="demo-carousel-stage">
          {allProjects.map((project, index) => {
            const position = getSlidePosition(index, currentIndex, allProjects.length);
            const style = getSlideStyle(position);
            
            return (
              <div 
                key={project.id} 
                className="demo-carousel-slide" 
                style={{
                  ...style,
                  transition: 'all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
                }} 
                onClick={() => position !== 0 && goToSlide(index)}
              >
                <div className={`glass-card demo-carousel-card ${project.isUpcoming ? 'upcoming-card' : ''}`}>
                  <div className="demo-carousel-content">
                    <div className="demo-project-header">
                      <h3 className="demo-project-title">
                        <ShinyText text={project.title} speed={2} />
                        {project.isUpcoming && (
                          <span className="upcoming-badge">
                            <Star size={16} />
                            <span>Coming Soon</span>
                          </span>
                        )}
                      </h3>
                      <div className={`demo-project-date ${project.isUpcoming ? 'upcoming-date' : ''}`}>
                        {project.isUpcoming ? <Clock size={16} /> : <Calendar size={16} />}
                        <span><ShinyText text={project.date ? project.date.toString() : "TBA"} speed={4} /></span>
                      </div>
                    </div>
                    
                    <p className="demo-project-description">
                      <ShinyText text={project.description} speed={2} />
                    </p>
                    
                    <div className="demo-project-technologies">
                      {project.technologies.map((tech, techIndex) => (
                        <span key={techIndex} className={`tech-tag ${project.isUpcoming ? 'upcoming-tech-tag' : 'demo-carousel-tech-tag'}`}>
                          <ShinyText text={tech} speed={2} />
                        </span>
                      ))}
                    </div>
                    
                    <div className="demo-project-actions">
                      {project.isUpcoming ? (
                        <div className="upcoming-button">
                          <Clock size={14} />
                          <span><ShinyText text="Coming Soon" speed={4} /></span>
                        </div>
                      ) : (
                        <Link to={`/demo/${project.id}`} className="demo-carousel-button">
                          <Play size={14} />
                          <span><ShinyText text="Try Demo" speed={4} /></span>
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        
        <div className="demo-carousel-indicators">
          {allProjects.map((project, index) => (
            <div 
              key={index}
              className={`demo-carousel-indicator ${index === currentIndex ? 'active' : ''} ${project.isUpcoming ? 'upcoming-indicator' : ''}`}
              onClick={() => goToSlide(index)}
              title={project.isUpcoming ? 'Upcoming Project' : project.title}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default InteractiveDemo;
