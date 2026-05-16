import { useState, useRef } from 'react';

export const MouseTracker = (intensity = 10) => {
  const ref = useRef<HTMLDivElement>(null);
  const [rotate, setRotate] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const mouseX = (e.clientX - centerX) / (rect.width / 2);
    const mouseY = (e.clientY - centerY) / (rect.height / 2);

    setRotate({ x: mouseX * intensity, y: mouseY * -intensity });
  };

  const handleMouseLeave = () => setRotate({ x: 0, y: 0 });

  const style = {
    transform: `perspective(1000px) rotateY(${rotate.x}deg) rotateX(${rotate.y}deg)`,
    transition: 'transform 0.15s ease-out',
  };

  return {
    ref,
    handleMouseMove,
    handleMouseLeave,
    style,
    isHovering: rotate.x !== 0,
  };
};
