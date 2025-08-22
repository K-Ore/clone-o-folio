import React, { Suspense, useRef, useEffect } from 'react';
import { User, MapPin } from 'lucide-react';
import LazyImage from './LazyImage';
import profile from '../../assets/profile.jpg';
import CircularText from '../../Animations/CircularText/CircularText';
import '../styles/Hero.css';
import '../styles/LazyImage.css';
import ShinyText from './ShinyText';


const Hero = () => {
  const heroCardRef = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!heroCardRef.current) return;
      const rect = heroCardRef.current.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      heroCardRef.current.style.setProperty('--x', `${x}%`);
      heroCardRef.current.style.setProperty('--y', `${y}%`);
    };

    const card = heroCardRef.current;
    if (card) {
      card.addEventListener('mousemove', handleMouseMove);
      return () => card.removeEventListener('mousemove', handleMouseMove);
    }
  }, []);

  const ProfilePlaceholder = () => (
    <div className="profile-placeholder">
      <User size={48} color="rgba(255, 255, 255, 0.5)" />
    </div>
  );


  return (
    <section className="hero-section">
      <div className="hero-content">
        <div className="hero-card liquid-glass" ref={heroCardRef}>
          <div className="liquid-surface">
            <div className="profile-section">
              <div className="profile-hover-layout ">
                <div className="profile-about">
                  <h3 className="about-title">
                    <ShinyText text="About Me" speed={2} />
                  </h3>
                  <p className="about-text">
                    <ShinyText text="Namaste! I'm Vipul Sahdev, a passionate and results-driven Java Full Stack Developer based in Delhi, India. I've successfully transitioned my skills to the IT field, where I've spent the last six months building and deploying full-stack applications. My journey is unique, as I strive to bridge logical programming with a deeper, more spiritual understanding, creating solutions that are not only technically excellent but also built with purpose." speed={3}/>
                  </p>
                </div>
              </div>              
              <div className="profile-center">

                <LazyImage
                  src={profile}
                  alt="Vipul Sahdev Profile"
                  className="profile-image-container "
                  placeholder={<ProfilePlaceholder />}
                />
                <CircularText
                  text="JAVA * FULLSTACK * WEB * DEVELOPER * "
                  onHover="speedUp"
                  spinDuration={20}
                  className="custom-class"
                />
                <h1 className="hero-title">
                  <ShinyText text="Vipul Sahdev" speed={2} />
                </h1>

                <div className="location ">
                  <MapPin size={16} />
                  <span><ShinyText text="Delhi, India" speed={2}/></span>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>

    </section>
  );
};

export default Hero;
