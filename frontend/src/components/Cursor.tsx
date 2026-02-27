import { useEffect, useRef } from 'react';

export default function Cursor() {
  const circleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const circle = circleRef.current;
    if (!circle) return;

    const moveCursor = (e: MouseEvent) => {
      circle.style.left = e.clientX + 'px';
      circle.style.top = e.clientY + 'px';
    };

    const handleMouseEnter = () => {
      circle.style.transform = 'translate(-50%, -50%) scale(1.3)';
      circle.style.backgroundColor = 'rgba(0, 168, 255, 0.18)'; // filled light blue, low opacity
      circle.style.borderColor = '#00A8FF';
    };
    const handleMouseLeave = () => {
      circle.style.transform = 'translate(-50%, -50%) scale(1)';
      circle.style.backgroundColor = 'rgba(0, 168, 255, 0.12)'; // keep a subtle fill always
      circle.style.borderColor = '#00A8FF';
    };

    // Set initial fill
    circle.style.backgroundColor = 'rgba(0, 168, 255, 0.12)';

    document.addEventListener('mousemove', moveCursor);
    document.querySelectorAll('a, button, .hover-circle').forEach((elem) => {
      elem.addEventListener('mouseenter', handleMouseEnter);
      elem.addEventListener('mouseleave', handleMouseLeave);
    });

    return () => {
      document.removeEventListener('mousemove', moveCursor);
      document.querySelectorAll('a, button, .hover-circle').forEach((elem) => {
        elem.removeEventListener('mouseenter', handleMouseEnter);
        elem.removeEventListener('mouseleave', handleMouseLeave);
      });
    };
  }, []);

  return (
    <div
      ref={circleRef}
      className="custom-cursor-animated"
      style={{
        left: '0px',
        top: '0px',
        transform: 'translate(-50%, -50%)',
      }}
    />
  );
}
