import React, { useRef, useState } from 'react';

/**
 * TiltCard component.
 * Applies a smooth 3D parallax tilt effect on mouse hover.
 * Measures mouse relative position to calculate pitch (rotateX) and yaw (rotateY).
 * Returns to normal state when mouse leaves.
 */
export default function TiltCard({ children, className = '', glowColor = 'rgba(0, 243, 255, 0.15)' }) {
  const cardRef = useRef(null);
  const [transform, setTransform] = useState('perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)');
  const [glowStyle, setGlowStyle] = useState({ opacity: 0, left: '0px', top: '0px' });

  const handleMouseMove = (e) => {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left; // mouse x within card
    const y = e.clientY - rect.top;  // mouse y within card

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    // Max rotation amount in degrees
    const maxRotate = 8;

    const rotateX = ((centerY - y) / centerY) * maxRotate;
    const rotateY = ((x - centerX) / centerX) * maxRotate;

    // Apply rotation transformation
    setTransform(
      `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.02, 1.02, 1.02)`
    );

    // Apply interactive radial glow coordinates
    setGlowStyle({
      opacity: 1,
      left: `${x}px`,
      top: `${y}px`,
      background: `radial-gradient(120px circle at ${x}px ${y}px, ${glowColor}, transparent 70%)`
    });
  };

  const handleMouseLeave = () => {
    // Reset rotations smoothly
    setTransform('perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)');
    setGlowStyle((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative overflow-hidden glass-card rounded-2xl transition-transform duration-200 ease-out select-none ${className}`}
      style={{ transform, transformStyle: 'preserve-3d' }}
    >
      {/* Dynamic Overlay Radial Glow */}
      <div 
        className="absolute -inset-[1px] rounded-2xl pointer-events-none transition-opacity duration-300 z-10"
        style={{ 
          opacity: glowStyle.opacity,
          background: glowStyle.background
        }}
      />
      
      {/* Content wrapper with depth */}
      <div className="relative z-20 w-full h-full" style={{ transform: 'translateZ(15px)' }}>
        {children}
      </div>
    </div>
  );
}
