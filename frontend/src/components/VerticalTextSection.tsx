import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const words = [
  'CRAFTING',
  'REMARKABLE',
  'AND',
  'EXCITING',
  'DIGITAL',
  'JOURNEYS',
];

export default function VerticalTextSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const wordsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(wordsRef.current, {
        opacity: 1,
        y: 0,
        duration: 1,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const addToWordsRef = (el: HTMLDivElement | null) => {
    if (el && !wordsRef.current.includes(el)) {
      wordsRef.current.push(el);
    }
  };

  return (
    <section
      ref={sectionRef}
      className="section-padding bg-neutral-light-grey overflow-hidden"
    >
      <div className="container-custom">
        <div className="flex flex-col items-center space-y-4 md:space-y-6">
          {words.map((word, index) => (
            <div
              key={index}
              ref={addToWordsRef}
              className="text-6xl md:text-8xl lg:text-9xl font-black text-gradient opacity-0 translate-y-12 tracking-tight"
            >
              {word}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
