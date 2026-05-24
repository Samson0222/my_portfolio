```javascript

import React, { useState, useRef, useEffect } from 'react';
import { Lightbulb, HeartPulse, GraduationCap, ShieldCheck, ChevronLeft, ChevronRight } from 'lucide-react';

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=Lato:wght@300;400;700&display=swap');

  :root {
    --bg-color: #f4f5f6;
    --card-bg: #ffffff;
    --gold: #c5a059;
    --gold-light: #e8d399;
    --text-main: #1a2530;
    --text-muted: #5a6b7c;
    --watercolor-blue: rgba(162, 185, 204, 0.25);
    --watercolor-grey: rgba(200, 200, 200, 0.2);
    
    /* Responsive Carousel Variables */
    --card-width: 320px;
    --card-gap: 32px;
    --card-height: 480px;
  }

  @media (max-width: 768px) {
    :root {
      --card-width: 280px;
      --card-gap: 20px;
      --card-height: 420px;
    }
  }

  * { box-sizing: border-box; margin: 0; padding: 0; }

  .awards-section {
    background-color: var(--bg-color);
    min-height: 100vh;
    font-family: 'Lato', sans-serif;
    padding: 4rem 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    overflow: hidden;
  }

  .section-header {
    text-align: center;
    margin-bottom: 2rem;
    padding: 0 2rem;
  }

  .section-title {
    font-family: 'Playfair Display', serif;
    font-size: 2.75rem;
    font-weight: 700;
    color: var(--text-main);
    margin-bottom: 1rem;
    letter-spacing: 1px;
  }

  .section-title span {
    color: var(--gold);
    font-style: italic;
  }

  .section-subtitle {
    color: var(--text-muted);
    font-size: 1.1rem;
    max-width: 600px;
    margin: 0 auto;
    font-weight: 300;
  }

  /* --- Infinite Carousel Styles --- */
  .carousel-wrapper {
    position: relative;
    width: 100%;
    height: 600px; /* Provides space for shadows and scaling */
    overflow: hidden;
    display: flex;
    align-items: center;
  }

  .carousel-track {
    position: absolute;
    left: 50%;
    display: flex;
    gap: var(--card-gap);
    align-items: center;
    height: 100%;
    transition: transform 0.5s cubic-bezier(0.4, 0, 0.2, 1);
  }

  .carousel-track.no-transition {
    transition: none !important;
  }

  .card-wrapper {
    flex: 0 0 auto;
    width: var(--card-width);
    height: var(--card-height);
    transition: transform 0.5s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.5s ease;
    opacity: 0.5;
    transform: scale(0.85);
  }

  .carousel-track.no-transition .card-wrapper {
    transition: none !important;
  }

  .card-wrapper.active {
    opacity: 1;
    transform: scale(1);
    z-index: 10;
  }

  .card-wrapper:hover:not(.active) {
    opacity: 0.8;
    transform: scale(0.9);
  }

  /* Navigation Buttons */
  .carousel-button {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    background: #fff;
    border: 1px solid var(--gold-light);
    color: var(--gold);
    width: 54px;
    height: 54px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    z-index: 20;
    box-shadow: 0 4px 15px rgba(0,0,0,0.05);
    transition: all 0.3s ease;
  }

  .carousel-button:hover {
    background: var(--gold);
    color: #fff;
    box-shadow: 0 6px 20px rgba(197, 160, 89, 0.3);
  }

  .carousel-button.prev { left: 2rem; }
  .carousel-button.next { right: 2rem; }

  @media (max-width: 768px) {
    .carousel-button { width: 44px; height: 44px; }
    .carousel-button.prev { left: 0.5rem; }
    .carousel-button.next { right: 0.5rem; }
  }

  /* --- Inside Card Styles --- */
  .card-container {
    position: relative;
    width: 100%;
    height: 100%;
    perspective: 1500px;
    cursor: pointer;
  }

  .card-inner {
    position: relative;
    width: 100%;
    height: 100%;
    transition: transform 0.8s cubic-bezier(0.4, 0, 0.2, 1);
    transform-style: preserve-3d;
  }

  .card-inner.is-flipped {
    transform: rotateY(180deg);
  }

  .card-face {
    position: absolute;
    width: 100%;
    height: 100%;
    backface-visibility: hidden;
    background-color: var(--card-bg);
    border-radius: 8px;
    box-shadow: 0 15px 35px rgba(0, 0, 0, 0.08);
    overflow: hidden;
  }

  /* Watercolor Backgrounds */
  .watercolor-blob-1 {
    position: absolute;
    top: -10%; left: -20%;
    width: 250px; height: 250px;
    background: radial-gradient(circle, var(--watercolor-blue) 0%, transparent 70%);
    border-radius: 50%;
    filter: blur(25px);
    z-index: 0;
  }

  .watercolor-blob-2 {
    position: absolute;
    bottom: -15%; right: -10%;
    width: 300px; height: 300px;
    background: radial-gradient(circle, var(--watercolor-grey) 0%, transparent 70%);
    border-radius: 50%;
    filter: blur(30px);
    z-index: 0;
  }

  /* Internal Glare Border */
  .internal-border {
    position: absolute;
    inset: 16px;
    border: 1px solid rgba(197, 160, 89, 0.4);
    z-index: 1;
    pointer-events: none;
    overflow: hidden;
  }

  .internal-border::after {
    content: '';
    position: absolute;
    top: -50%;
    left: -100%;
    width: 50%;
    height: 200%;
    background: linear-gradient(to right, 
      transparent 0%, 
      rgba(255, 255, 255, 0.8) 50%, 
      transparent 100%
    );
    transform: skewX(-25deg);
    animation: border-glare 4s cubic-bezier(0.4, 0, 0.2, 1) infinite;
  }

  @keyframes border-glare {
    0% { left: -100%; }
    50%, 100% { left: 200%; }
  }

  /* Corners */
  .corner-decor {
    position: absolute;
    width: 60px;
    height: 60px;
    z-index: 2;
    pointer-events: none;
    opacity: 0.8;
  }
  .corner-top-left { top: 12px; left: 12px; }
  .corner-bottom-right { bottom: 12px; right: 12px; transform: rotate(180deg); }

  /* Content Wrapper */
  .card-content {
    position: relative;
    z-index: 5;
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    padding: 3rem 2rem;
  }

  .card-front .card-content {
    justify-content: center;
    align-items: center;
    text-align: center;
  }

  .icon-wrapper {
    color: var(--gold);
    margin-bottom: 2rem;
    position: relative;
  }

  .icon-wrapper::before {
    content: '';
    position: absolute;
    top: 50%; left: 50%;
    transform: translate(-50%, -50%);
    width: 80px; height: 80px;
    background: radial-gradient(circle, rgba(197, 160, 89, 0.15) 0%, transparent 60%);
    border-radius: 50%;
    z-index: -1;
  }

  .front-title {
    font-family: 'Playfair Display', serif;
    font-size: 1.25rem;
    font-weight: 600;
    color: var(--text-main);
    letter-spacing: 2px;
    text-transform: uppercase;
    line-height: 1.4;
  }

  .flip-hint {
    position: absolute;
    bottom: 2.5rem;
    font-family: 'Playfair Display', serif;
    font-style: italic;
    font-size: 0.9rem;
    color: var(--gold);
    opacity: 0.8;
    letter-spacing: 1px;
  }

  .card-back {
    transform: rotateY(180deg);
  }

  .card-back .card-content {
    justify-content: center;
    text-align: center;
  }

  .back-title {
    font-family: 'Playfair Display', serif;
    font-size: 1.8rem;
    font-weight: 700;
    color: var(--text-main);
    margin-bottom: 0.75rem;
    line-height: 1.2;
  }

  .back-subtitle {
    font-size: 0.9rem;
    color: var(--gold);
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 1px;
    margin-bottom: 1.5rem;
  }

  .divider {
    width: 40px;
    height: 1px;
    background-color: var(--gold-light);
    margin: 0 auto 1.5rem auto;
  }

  .back-desc {
    font-size: 0.95rem;
    color: var(--text-muted);
    line-height: 1.7;
    font-weight: 300;
  }
`;

const CornerLeaf = ({ className }) => (
  <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M0 0 L100 0 L100 2 C60 2 2 60 2 100 L0 100 L0 0 Z" fill="#c5a059" opacity="0.3"/>
    <path d="M15 15 Q 40 10, 50 30 Q 30 40, 15 15 Z" stroke="#c5a059" strokeWidth="1" fill="none"/>
    <path d="M15 15 Q 10 40, 30 50 Q 40 30, 15 15 Z" stroke="#c5a059" strokeWidth="1" fill="none"/>
    <path d="M35 8 Q 55 5, 65 20 Q 45 30, 35 8 Z" stroke="#c5a059" strokeWidth="1" fill="none"/>
    <path d="M8 35 Q 5 55, 20 65 Q 30 45, 8 35 Z" stroke="#c5a059" strokeWidth="1" fill="none"/>
    <circle cx="65" cy="45" r="1.5" fill="#c5a059"/>
    <circle cx="45" cy="65" r="1.5" fill="#c5a059"/>
    <circle cx="55" cy="55" r="1" fill="#c5a059"/>
  </svg>
);

const ElegantCard = ({ award, isActive, onCardClick }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  // Auto-unflip when the card is no longer active (scrolls away)
  useEffect(() => {
    if (!isActive && isFlipped) {
      setIsFlipped(false);
    }
  }, [isActive, isFlipped]);

  const handleClick = () => {
    if (isActive) {
      // If it's the center card, flip it
      setIsFlipped(!isFlipped);
    } else {
      // If it's a side card, scroll to it
      onCardClick();
    }
  };

  return (
    <div className="card-container" onClick={handleClick}>
      <div className={`card-inner ${isFlipped ? 'is-flipped' : ''}`}>
        
        {/* FRONT */}
        <div className="card-face card-front">
          <div className="watercolor-blob-1"></div>
          <div className="watercolor-blob-2"></div>
          <div className="internal-border"></div>
          <CornerLeaf className="corner-decor corner-top-left" />
          <CornerLeaf className="corner-decor corner-bottom-right" />

          <div className="card-content">
            <div className="icon-wrapper">
              {award.icon}
            </div>
            <h3 className="front-title">{award.frontTitle}</h3>
            <div className="flip-hint">{isActive ? "Click to read more" : ""}</div>
          </div>
        </div>

        {/* BACK */}
        <div className="card-face card-back">
          <div className="watercolor-blob-1" style={{opacity: 0.5}}></div>
          <div className="internal-border"></div>
          <CornerLeaf className="corner-decor corner-top-left" />
          <CornerLeaf className="corner-decor corner-bottom-right" />

          <div className="card-content">
            <h2 className="back-title">{award.backTitle}</h2>
            {award.backSubtitle && <h4 className="back-subtitle">{award.backSubtitle}</h4>}
            <div className="divider"></div>
            <p className="back-desc">{award.backDesc}</p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default function App() {
  const originalAwards = [
    {
      icon: <Lightbulb size={48} strokeWidth={1} />,
      frontTitle: "Innovation &\nEnterprise",
      backTitle: "National Finalist",
      backSubtitle: "Hilti ITC 2024 (Team VeraxAI)",
      backDesc: "Developed an AI-powered HR system designed to strengthen enterprise talent acquisition capabilities."
    },
    {
      icon: <HeartPulse size={48} strokeWidth={1} />,
      frontTitle: "Health &\nTechnology",
      backTitle: "3rd Prize",
      backSubtitle: "Medical Grand Challenge",
      backDesc: "Innovated at the intersection of healthcare and cutting-edge technology to tackle real-world medical challenges."
    },
    {
      icon: <GraduationCap size={48} strokeWidth={1} />,
      frontTitle: "Academic\nExcellence",
      backTitle: "First Class Honours",
      backSubtitle: "BSc Artificial Intelligence",
      backDesc: "Awarded Bachelor of Computer Science, graduating with highest distinction and a deep, formalized understanding of intelligent systems."
    },
    {
      icon: <ShieldCheck size={48} strokeWidth={1} />,
      frontTitle: "Security &\nResilience",
      backTitle: "RCCE Workshop",
      backSubtitle: "Cybersecurity Training",
      backDesc: "Completed the 'Attack, Protect and How to Hack' cybersecurity workshop, ensuring security is built into the foundation of my development."
    }
  ];

  const realCount = originalAwards.length;
  // Duplicate the array 3 times (Left Clone, Real, Right Clone) for seamless infinity
  const items = [...originalAwards, ...originalAwards, ...originalAwards];
  
  const carouselRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(realCount); // Start in the middle "Real" block
  const [isTransitioning, setIsTransitioning] = useState(true);
  const [isAnimating, setIsAnimating] = useState(false);

  const handleNext = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setIsTransitioning(true);
    setCurrentIndex(prev => prev + 1);
  };

  const handlePrev = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setIsTransitioning(true);
    setCurrentIndex(prev => prev - 1);
  };

  const handleCardClick = (index) => {
    if (index === currentIndex || isAnimating) return;
    setIsAnimating(true);
    setIsTransitioning(true);
    setCurrentIndex(index);
  };

  // This handles the invisible jump when we reach the cloned boundaries
  const handleTransitionEnd = (e) => {
    // Ensure we only listen to the main track's transform transition
    if (e.target !== carouselRef.current || e.propertyName !== 'transform') return;
    
    setIsAnimating(false);

    if (currentIndex >= realCount * 2) {
      // Reached the right clone block -> jump back to start of real block
      setIsTransitioning(false);
      setCurrentIndex(currentIndex - realCount);
    } else if (currentIndex < realCount) {
      // Reached the left clone block -> jump forward to end of real block
      setIsTransitioning(false);
      setCurrentIndex(currentIndex + realCount);
    }
  };

  // Restores the CSS transition immediately after the invisible jump is rendered
  useEffect(() => {
    if (!isTransitioning) {
      let frame1, frame2;
      frame1 = requestAnimationFrame(() => {
        frame2 = requestAnimationFrame(() => {
          setIsTransitioning(true);
        });
      });
      return () => {
        cancelAnimationFrame(frame1);
        cancelAnimationFrame(frame2);
      };
    }
  }, [isTransitioning]);

  return (
    <>
      <style>{styles}</style>
      <div className="awards-section">
        
        <header className="section-header">
          <h1 className="section-title">My <span>Awards & Recognition</span></h1>
          <p className="section-subtitle">Milestones in innovation, academic excellence, and competitive problem-solving.</p>
        </header>

        <div className="carousel-wrapper">
          <button className="carousel-button prev" onClick={handlePrev} aria-label="Previous">
            <ChevronLeft size={24} />
          </button>
          
          <div 
            className={`carousel-track ${!isTransitioning ? 'no-transition' : ''}`} 
            ref={carouselRef}
            onTransitionEnd={handleTransitionEnd}
            // Math dynamically centers the active card regardless of screen width
            style={{ 
              transform: `translateX(calc(-1 * (${currentIndex} * (var(--card-width) + var(--card-gap)) + (var(--card-width) / 2))))` 
            }}
          >
            {items.map((award, i) => (
              <div 
                key={i} 
                className={`card-wrapper ${i === currentIndex ? 'active' : ''}`}
              >
                <ElegantCard 
                  award={award} 
                  isActive={i === currentIndex} 
                  onCardClick={() => handleCardClick(i)} 
                />
              </div>
            ))}
          </div>

          <button className="carousel-button next" onClick={handleNext} aria-label="Next">
            <ChevronRight size={24} />
          </button>
        </div>
        
      </div>
    </>
  );
}