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
      circle.style.transform = 'translate(-50%, -50%) scale(1.5)';
      circle.style.backgroundColor = '#00A8FF'; // theme accent blue
      circle.style.borderColor = '#00A8FF';
    };
    const handleMouseLeave = () => {
      circle.style.transform = 'translate(-50%, -50%) scale(1)';
      circle.style.backgroundColor = 'transparent';
      circle.style.borderColor = '#00A8FF';
    };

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
