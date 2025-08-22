import React from 'react';
import { Code } from 'lucide-react';
import GlassCard from '../components/common/GlassCard';
import ShinyText from '../components/common/ShinyText';
import '../components/styles/Skills.css';


const SkillsPage = () => {
  const skills = [
    { name: 'Java', icon: '☕', level: 15 },
    { name: 'Spring Boot', icon: '🍃', level: 10 },
    { name: 'React', icon: '⚛️', level: 85 },
    { name: 'Node.js', icon: '🟢', level: 20 },
    { name: 'MySQL', icon: '🗄️', level: 85 },
    { name: 'MongoDB', icon: '🍃', level: 15 },
    { name: 'JavaScript', icon: '🟨', level: 80 },
    { name: 'HTML/CSS', icon: '🎨', level: 85 },
    { name: 'Git', icon: '📚', level: 80 }
  ];

  const skillCategories = [
    {
      title: 'Frontend Development',
      skills: skills.filter(skill => ['React', 'JavaScript', 'HTML/CSS'].includes(skill.name))
    },
    {
      title: 'Backend Development', 
      skills: skills.filter(skill => ['Java', 'Spring Boot', 'Node.js'].includes(skill.name))
    },
    {
      title: 'Database & Tools',
      skills: skills.filter(skill => ['MySQL', 'MongoDB', 'Git'].includes(skill.name))
    }
  ];

  return (
    <div className="portfolio-container">
      <section className="page-header">
        <div className="page-hero">
          <h1 className="page-title">
            <ShinyText text="Technical Skills" speed={4} />
          </h1>
          <p className="page-subtitle">
            <ShinyText 
              text="A comprehensive overview of my technical expertise and proficiency levels"
              speed={2}
            />
          </p>
        </div>
      </section>

      <section className="skills-section">
        <div className="skills-overview">
          <GlassCard className="skills-intro-card">
            <div className="skills-intro">
              <h2>
                <ShinyText text="My Technical Journey" speed={3} />
              </h2>
              <p>
                <ShinyText 
                  text="Over the course of my development journey, I've cultivated expertise across multiple technologies and frameworks. Here's a breakdown of my technical skills and proficiency levels."
                  speed={2}
                />
              </p>
            </div>
          </GlassCard>
        </div>

        <div className="skills-categories">
          {skillCategories.map((category, categoryIndex) => (
            <GlassCard key={categoryIndex} className="skills-category-card">
              <div className="card-header">
                <Code className="card-icon" />
                <h3>
                  <ShinyText text={category.title} speed={3} />
                </h3>
              </div>
              <div className="skills-grid">
                {category.skills.map((skill, index) => (
                  <div key={index} className="skill-item">
                    <div className="skill-header">
                      <span className="skill-icon">{skill.icon}</span>
                      <span className="skill-name">
                        <ShinyText text={skill.name} speed={2} />
                      </span>
                    </div>
                    <div className="skill-bar">
                      <div 
                        className="skill-progress" 
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                    <span className="skill-percentage">
                      <ShinyText text={`${skill.level}%`} speed={1} />
                    </span>
                  </div>
                ))}
              </div>
            </GlassCard>
          ))}
        </div>
      </section>
    </div>
  );
};

export default SkillsPage;
