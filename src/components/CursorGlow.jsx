import React, { useEffect, useState } from 'react';

const CursorGlow = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const updatePosition = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e) => {
      if (e.target.closest('a') || e.target.closest('button')) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', updatePosition);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', updatePosition);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  return (
    <>
      <div 
        className="fixed top-0 left-0 w-8 h-8 border border-primary/50 rounded-full pointer-events-none z-[100] transition-transform duration-100 ease-out hidden md:block mix-blend-screen"
        style={{ 
          transform: `translate(${position.x - 16}px, ${position.y - 16}px) scale(${isHovering ? 1.5 : 1})`,
          backgroundColor: isHovering ? 'rgba(108, 99, 255, 0.1)' : 'transparent'
        }}
      />
      <div 
        className="fixed top-0 left-0 w-2 h-2 bg-secondary rounded-full pointer-events-none z-[100] hidden md:block"
        style={{ transform: `translate(${position.x - 4}px, ${position.y - 4}px)` }}
      />
      <div 
        className="fixed top-0 left-0 w-[400px] h-[400px] bg-primary/5 rounded-full pointer-events-none z-0 hidden md:block blur-[100px] transition-transform duration-500 ease-out"
        style={{ transform: `translate(${position.x - 200}px, ${position.y - 200}px)` }}
      />
    </>
  );
};

export default CursorGlow;
