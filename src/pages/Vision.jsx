import React, { useState, useEffect, useCallback } from 'react';
import { Lightbulb, Target, Heart, BookOpen } from 'lucide-react';
import ShinyText from '../components/common/ShinyText';
import '../components/styles/Vision.css';

const VisionPage = () => {
  const visionPoints = [
    {
      id: 'statement',
      icon: <Lightbulb size={32} />,
      title: 'Vision Statement',
      content: 'To create a bridge between ancient wisdom and modern technology, helping individuals discover their true potential through the logical application of spiritual principles. Transform is just the beginning of this mission to make timeless wisdom accessible, practical, and transformative for the digital age.'
    },
    {
      id: 'mission',
      icon: <Target size={32} />,
      title: 'Mission',
      content: 'To create innovative solutions that bridge the gap between ancient and modern technology, making spiritual principles accessible and practical.'
    },
    {
      id: 'values',
      icon: <Heart size={32} />,
      title: 'Values',
      content: 'Integrity, continuous learning, spiritual growth, and the belief that technology should serve humanity\'s higher purpose and well-being.'
    },
    {
      id: 'philosophy',
      icon: <BookOpen size={32} />,
      title: 'Philosophy',
      content: 'The same logical thinking that creates efficient code can unlock the profound wisdom found in ancient texts like the Vedas, Upanishads, and Bhagavad Gita.'
    }
  ];

  const VisionCarousel = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isHovered, setIsHovered] = useState(false);
    const [radius, setRadius] = useState(280);

    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth < 768) setRadius(180);
            else if (window.innerWidth < 1024) setRadius(250);
            else setRadius(280);
        };
        handleResize();
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const goToNext = useCallback(() => {
      setCurrentIndex(prevIndex => (prevIndex === visionPoints.length - 1 ? 0 : prevIndex + 1));
    }, [visionPoints.length]);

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
        const angle = (360 / visionPoints.length) * position;
        if (position === 0) {
            return { transform: `translateZ(0) scale(1.1)`, zIndex: 10, opacity: 1, filter: 'blur(0px)' };
        }
        if (Math.abs(position) === 1) {
            const translateX = position > 0 ? radius : -radius;
            return { transform: `translateX(${translateX}px) translateZ(-150px) rotateY(${-angle * 0.4}deg) scale(0.9)`, zIndex: 5, opacity: 0.6, filter: 'blur(3px)' };
        }
        return { transform: `translateZ(-300px) scale(0.7)`, zIndex: 1, opacity: 0.3, filter: 'blur(5px)' };
    };

    return (
      <div className="vision-carousel-container" onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => setIsHovered(false)}>
        <div className="vision-carousel-stage">
          {visionPoints.map((point, index) => {
            const position = getSlidePosition(index, currentIndex, visionPoints.length);
            const style = getSlideStyle(position);
            return (
              <div key={point.id} className="vision-carousel-slide" style={style} onClick={() => position !== 0 && goToSlide(index)}>
                <div className="glass-card vision-point-card">
                  <div className="vision-point-icon">{point.icon}</div>
                  <div className="vision-point-content">
                    <h3 className="vision-point-title"><ShinyText text={point.title} speed={3} /></h3>
                    <p className="vision-point-text"><ShinyText text={point.content} speed={2} /></p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        <div className="vision-carousel-indicators">
          {visionPoints.map((_, index) => (
            <div key={index} className={`vision-carousel-indicator ${index === currentIndex ? 'active' : ''}`} onClick={() => goToSlide(index)} />
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="portfolio-container">
      <section className="vision-section">
        <VisionCarousel />
      </section>
    </div>
  );
};

export default VisionPage;
