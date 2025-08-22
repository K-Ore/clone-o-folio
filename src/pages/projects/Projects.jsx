import React from 'react';
import './Projects.css';
import ShinyText from '../../components/common/ShinyText';
import InteractiveDemos from './InteractiveDemos';
import LiveViewProjects from './LiveViewProjects';

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: "Weather Forecast Application",
      description: "Real-time weather forecast application that provides 5-day weather predictions for any city worldwide.",
      technologies: ["React", "OpenWeather API"],
      date: "06-08-2025",
      hasDemo: true
    },
    {
      id: 2,
      title: "QR Code Generator & Reader",
      description: "Convert any URL or text into a QR code, or scan a QR code to reveal its content. Modern, secure, and easy to use.",
      technologies: ["React", "JavaScript", "CSS", "Vite"],
      github: "https://github.com/K-Ore/qrcode.git",
      live: " ",
      date: "09-08-2025",
      hasDemo: true
    },
    {
      id: 3,
      title: "URL Shortener",
      description: "Transform long URLs into short, shareable links. Track clicks, manage your shortened URLs, and monitor analytics with this modern URL shortening tool.",
      technologies: ["React", "URL APIs", "JavaScript", "CSS"],
      github: "https://github.com/K-Ore/url-shortner.git",
      live: " ",
      date: false,
      hasDemo: true
    },
    {
      id: 4,
      title: "Transform",
      description: "Discover timeless wisdom from Hindu scriptures and transform it into practical skills for modern life. Your journey to inner growth and spiritual enlightenment begins here.",
      technologies: ["JavaScript", "React", "CSS", "Tailwind", "Vite"],
      github: "https://github.com/K-Ore/transform.git",
      live: "https://transform-weld.vercel.app/",
      date: "13-08-2025",
      hasDemo: false
    },
    {
      id: 5,
      title: "Western Clothing Hub",
      description: "Clothing made easy using our simple e-commerce website.",
      technologies: ["JavaScript", "React", "CSS", "Tailwind", "Vite"],
      github: "https://github.com/K-Ore/clothing_store.git",
      live: "https://clothing-store-6zliic4to-k-ores-projects.vercel.app",
      hasDemo: false
    },
    {
      id: 6,
      title: "Studio at Glitters",
      description: "Studio specializing in brand identity, web design, and digital experiences that elevate your brand.",
      technologies: ["JavaScript", "React", "CSS", "Tailwind", "Vite"],
      github: "https://github.com/K-Ore/studio_at_glitter.git",
      live: "https://studio-at-glitter-70uzigwc7-k-ores-projects.vercel.app",
      hasDemo: false
    },
    {
      id: 7,
      title: "Showk",
      description: "Experience the future of movie streaming with AI-powered recommendations that understand your unique taste and mood.",
      technologies: ["React", "JavaScript", "CSS", "Vite"],
      github: "https://github.com/K-Ore/stream.git",
      live: "https://stream-o3pj0g0m1-k-ores-projects.vercel.app",
      date: "09-08-2025",
      hasDemo: false
    }
  ];

  const demoProjects = projects.filter(project => project.hasDemo);
  const liveViewProjects = projects.filter(project => !project.hasDemo);

  return (
    <div className="portfolio-container">
      <section className="projects-header">
        <div className="projects-hero">
          <h1 className="projects-title">
            <ShinyText 
              text="My Projects" 
              disabled={false} 
              speed={3} 
              className='custom-class' 
            />
          </h1>
          <p className="projects-subtitle">
            <ShinyText 
              text="A showcase of my technical journey and creative solutions" 
              disabled={false} 
              speed={2} 
              className='custom-class' 
            />
          </p>
        </div>
      </section>

      <InteractiveDemos projects={demoProjects} />

      <LiveViewProjects projects={liveViewProjects} />
    </div>
  );
};

export default Projects;
