import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function CareersSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(contentRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="section-padding bg-white">
      <div className="container-custom">
        <div
          ref={contentRef}
          className="text-center space-y-6 max-w-3xl mx-auto opacity-0 translate-y-8"
        >
          <span className="text-sm font-semibold text-accent-blue uppercase tracking-wider">
            CAREERS
          </span>
          <h2 className="text-section-title font-bold text-primary-navy">
            Join Our Journey
          </h2>
          <p className="text-xl text-neutral-grey">
            Employees Across the Globe
            <br />
            750+
          </p>
          <p className="text-lg text-neutral-grey">
            Join a team where your ideas matter, your skills are nurtured, and
            your potential is limitless.
            <br />
            Explore opportunities that align with your passion and be a part of
            our exciting journey.
          </p>
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className="mt-6 px-8 py-4 border-2 border-accent-blue text-accent-blue font-semibold rounded-lg hover:bg-accent-blue hover:text-white transition-all duration-300"
          >
            View All Openings
          </motion.button>
        </div>
      </div>
    </section>
  );
}
