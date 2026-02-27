import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { FaPlay } from 'react-icons/fa';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { processContent } from '../config';

gsap.registerPlugin(ScrollTrigger);

const ProcessSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const stepsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate timeline line
      if (timelineRef.current) {
        gsap.fromTo(
          timelineRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 1.5,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: timelineRef.current,
              start: 'top 80%',
              once: true,
            },
          },
        );
      }

      // Animate steps
      stepsRef.current.forEach((step, index) => {
        if (step) {
          gsap.fromTo(
            step,
            { opacity: 0, y: 60, scale: 0.9 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.8,
              ease: 'back.out(1.4)',
              scrollTrigger: {
                trigger: step,
                start: 'top 85%',
                once: true,
              },
              delay: index * 0.2,
            },
          );
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const addToStepsRef = (el: HTMLDivElement | null) => {
    if (el && !stepsRef.current.includes(el)) {
      stepsRef.current.push(el);
    }
  };

  return (
    <section
      ref={sectionRef}
      className="relative py-32 bg-primary-navy overflow-hidden"
    >
      {/* Animated Background */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-64 h-64 bg-accent-blue rounded-full blur-3xl animate-float-slow" />
        <div
          className="absolute bottom-20 right-20 w-80 h-80 bg-accent-cyan rounded-full blur-3xl animate-float-slow"
          style={{ animationDelay: '2s' }}
        />
      </div>

      <div className="container-custom relative z-10">
        {/* Header */}
        <div className="text-center mb-20">
          <motion.span
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-block px-6 py-2 bg-white/10 backdrop-blur-md border border-white/20 text-white font-semibold rounded-full text-sm mb-6"
          >
            ✦ {processContent.badge} ✦
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-6xl font-bold text-white mb-6"
          >
            {processContent.title}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-xl text-white/80 max-w-3xl mx-auto"
          >
            {processContent.subtitle}
          </motion.p>
        </div>

        {/* Timeline Process */}
        <div className="relative max-w-6xl mx-auto mb-20">
          {/* Timeline Line */}
          <div className="absolute top-1/2 left-0 w-full h-1 bg-white/10 hidden lg:block">
            <div
              ref={timelineRef}
              className="h-full bg-gradient-to-r from-accent-blue to-accent-cyan origin-left"
              style={{ transform: 'scaleX(0)' }}
            />
          </div>

          {/* Steps */}
          <div className="grid lg:grid-cols-3 gap-12 lg:gap-8">
            {processContent.steps.map((step, index) => (
              <div key={step.id} ref={addToStepsRef} className="opacity-0">
                <motion.div whileHover={{ y: -10 }} className="relative">
                  {/* Number Badge */}
                  <div className="relative z-20 w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-accent-blue to-accent-cyan rounded-2xl flex items-center justify-center shadow-glow-blue">
                    <span className="text-white text-3xl font-bold">
                      {step.id}
                    </span>
                  </div>

                  {/* Card */}
                  <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-8 hover:bg-white/10 hover:border-accent-cyan/50 transition-all duration-500 group">
                    {/* Image */}
                    <div className="relative h-48 rounded-2xl overflow-hidden mb-6">
                      <img
                        src={step.image}
                        alt={step.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-primary-navy/80 to-transparent" />
                    </div>

                    {/* Content */}
                    <h4 className="text-2xl font-bold text-white mb-4 group-hover:text-accent-cyan transition-colors duration-300">
                      {step.title}
                    </h4>
                    <p className="text-white/70 leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                  {/* Connector Arrow (Desktop) */}
                  {index < processContent.steps.length - 1 && (
                    <div className="hidden lg:block absolute top-10 -right-12 w-8 h-8">
                      <svg
                        className="w-full h-full text-accent-cyan"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M13 7l5 5m0 0l-5 5m5-5H6"
                        />
                      </svg>
                    </div>
                  )}
                </motion.div>
              </div>
            ))}
          </div>
        </div>

        {/* Video CTA */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative max-w-5xl mx-auto"
        >
          <div className="relative h-96 rounded-3xl overflow-hidden shadow-2xl group">
            <img
              src="/images/01(3).webp"
              alt="Video background"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary-navy via-primary-navy/50 to-transparent" />

            {/* Content */}
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-6 p-8">
              {/* Play Button */}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="relative group"
              >
                <motion.div
                  animate={{ scale: [1, 1.3, 1], opacity: [0.7, 0, 0.7] }}
                  transition={{
                    duration: 2.5,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className="absolute inset-0 bg-accent-cyan rounded-full"
                />
                <div className="relative w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-2xl group-hover:bg-accent-cyan transition-colors duration-300">
                  <FaPlay className="text-accent-blue text-3xl ml-2 group-hover:text-white transition-colors duration-300" />
                </div>
              </motion.button>

              <h3 className="text-white text-2xl md:text-3xl font-bold text-center max-w-2xl">
                {processContent.videoSection.title}
              </h3>

              <motion.a
                href={processContent.videoSection.buttonHref}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-4 bg-accent-blue text-white font-bold rounded-full shadow-glow-blue hover:bg-accent-cyan transition-colors duration-300"
              >
                {processContent.videoSection.buttonText}
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ProcessSection;
