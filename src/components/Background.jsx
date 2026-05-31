import React, { useEffect, useRef } from 'react';

/**
 * Interactive Background component.
 * Renders a full-screen HTML5 Canvas particle system.
 * Particles move naturally and form connecting lines when close.
 * They also drift slightly towards the mouse pointer when it is nearby.
 */
export default function Background() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationFrameId;

    // Resize handler to maintain full screen bounds
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    // Track mouse position
    const mouse = {
      x: null,
      y: null,
      radius: 160 // Interactive radius around mouse
    };

    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const handleMouseLeave = () => {
      mouse.x = null;
      mouse.y = null;
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);

    // Particle class definition
    class Particle {
      constructor() {
        this.reset(true);
      }

      reset(init = false) {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 1.5 + 0.8;
        this.vx = (Math.random() - 0.5) * 0.4;
        this.vy = (Math.random() - 0.5) * 0.4;
        this.color = Math.random() > 0.5 ? 'rgba(0, 243, 255, 0.4)' : 'rgba(189, 0, 255, 0.4)';
        
        // Custom variables for subtle glows
        this.alpha = Math.random();
        this.alphaDirection = Math.random() > 0.5 ? 0.005 : -0.005;
      }

      update() {
        // Move particle
        this.x += this.vx;
        this.y += this.vy;

        // Pulse alpha
        this.alpha += this.alphaDirection;
        if (this.alpha > 0.8 || this.alpha < 0.2) {
          this.alphaDirection = -this.alphaDirection;
        }

        // Screen boundary check
        if (this.x < 0 || this.x > canvas.width) this.vx = -this.vx;
        if (this.y < 0 || this.y > canvas.height) this.vy = -this.vy;

        // Interaction with mouse (gentle attraction/repulsion)
        if (mouse.x !== null && mouse.y !== null) {
          const dx = mouse.x - this.x;
          const dy = mouse.y - this.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          if (distance < mouse.radius) {
            const force = (mouse.radius - distance) / mouse.radius;
            // Drag particle slightly towards mouse
            this.x += (dx / distance) * force * 0.8;
            this.y += (dy / distance) * force * 0.8;
          }
        }
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.color.replace('0.4', this.alpha.toFixed(2));
        ctx.fill();
      }
    }

    // Initialize particles
    const particleCount = Math.min(80, Math.floor((canvas.width * canvas.height) / 18000));
    const particles = Array.from({ length: particleCount }, () => new Particle());

    // Loop logic to animate and connect lines
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Update & Draw particles
      particles.forEach((p) => {
        p.update();
        p.draw();
      });

      // Connect particles if they are close
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 110) {
            // Check if mouse is near the midpoint for brighter lines
            let alpha = (110 - distance) / 110 * 0.15;
            
            if (mouse.x !== null && mouse.y !== null) {
              const midX = (particles[i].x + particles[j].x) / 2;
              const midY = (particles[i].y + particles[j].y) / 2;
              const mDx = mouse.x - midX;
              const mDy = mouse.y - midY;
              const mDist = Math.sqrt(mDx * mDx + mDy * mDy);
              if (mDist < mouse.radius) {
                // Boost line opacity based on mouse proximity
                alpha += ((mouse.radius - mDist) / mouse.radius) * 0.25;
              }
            }

            // Draw line
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            
            // Create a gradient between particle colors
            const grad = ctx.createLinearGradient(particles[i].x, particles[i].y, particles[j].x, particles[j].y);
            grad.addColorStop(0, `rgba(0, 243, 255, ${alpha})`);
            grad.addColorStop(1, `rgba(189, 0, 255, ${alpha})`);
            
            ctx.strokeStyle = grad;
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0 bg-transparent"
    />
  );
}
