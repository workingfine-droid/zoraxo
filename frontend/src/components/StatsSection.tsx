import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

import { statsContent } from '../config';
const stats = statsContent.items;

export default function StatsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement[]>([]);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 75%',
        once: true,
        onEnter: () => {
          if (!hasAnimated) {
            setHasAnimated(true);

            // Animate stat items
            gsap.to(statsRef.current, {
              opacity: 1,
              y: 0,
              duration: 0.8,
              stagger: 0.1,
              ease: 'power3.out',
            });

            // Counter animation
            statsRef.current.forEach((stat, index) => {
              const numberElement = stat?.querySelector('.stat-number');
              if (numberElement) {
                const target = stats[index].value;
                const obj = { value: 0 };

                gsap.to(obj, {
                  value: target,
                  duration: 2.5,
                  ease: 'power2.out',
                  onUpdate: () => {
                    numberElement.textContent = Math.ceil(obj.value).toString();
                  },
                });
              }
            });
          }
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [hasAnimated]);

  const addToStatsRef = (el: HTMLDivElement | null) => {
    if (el && !statsRef.current.includes(el)) {
      statsRef.current.push(el);
    }
  };

  return (
    <section ref={sectionRef} className="section-padding bg-white">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-4">
          {stats.map((stat, index) => (
            <div
              key={index}
              ref={addToStatsRef}
              className="text-center p-6 opacity-0 translate-y-8"
            >
              <div className="stat-number text-6xl lg:text-7xl font-bold text-accent-blue mb-2">
                0
              </div>
              <div className="text-suffix inline-block text-6xl lg:text-7xl font-bold text-accent-blue">
                {stat.suffix}
              </div>
              <div className="text-lg lg:text-xl text-neutral-grey font-medium mt-2">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
