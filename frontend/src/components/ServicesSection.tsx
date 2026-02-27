import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    id: 1,
    title: 'CCTV Surveillance',
    subtitle: 'Smart Security',
    description:
      'HD cameras with AI analytics for enhanced monitoring and seamless security integration.',
    size: 'large',
  },
  {
    id: 2,
    title: 'IP PBX Solutions',
    subtitle: 'Unified Communications',
    description:
      'VoIP systems for cost-effective telephony and improved collaboration.',
    size: 'medium',
  },
  {
    id: 3,
    title: 'Wi-Fi Campus',
    subtitle: 'Network Design',
    description:
      'Robust WiFi infrastructure with advanced security for large facilities.',
    size: 'medium',
  },
  {
    id: 4,
    title: 'Smart Class',
    subtitle: 'Interactive Learning',
    description: 'Modern education with AV equipment and interactive displays.',
    size: 'small',
  },
  {
    id: 5,
    title: 'OMR Technology',
    subtitle: 'High-Speed Scanning',
    description: 'Process 10,000+ documents daily with optical mark readers.',
    size: 'small',
  },
  {
    id: 6,
    title: 'ICR Processing',
    subtitle: 'Form Automation',
    description: 'Advanced data capture from forms with TELEform software.',
    size: 'small',
  },
];

export default function ServicesSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title animation
      if (titleRef.current) {
        const chars = titleRef.current.querySelectorAll('.char');
        gsap.fromTo(
          chars,
          { opacity: 0, y: 50, rotateX: -90 },
          {
            opacity: 1,
            y: 0,
            rotateX: 0,
            duration: 0.8,
            stagger: 0.03,
            ease: 'back.out(1.7)',
            scrollTrigger: {
              trigger: titleRef.current,
              start: 'top 80%',
              once: true,
            },
          },
        );
      }

      // Cards animation
      cardsRef.current.forEach((card, index) => {
        if (card) {
          gsap.fromTo(
            card,
            {
              opacity: 0,
              scale: 0.8,
              rotateY: -15,
            },
            {
              opacity: 1,
              scale: 1,
              rotateY: 0,
              duration: 1,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 90%',
                once: true,
              },
              delay: index * 0.1,
            },
          );
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const addToCardsRef = (el: HTMLDivElement | null) => {
    if (el && !cardsRef.current.includes(el)) {
      cardsRef.current.push(el);
    }
  };

  const splitText = (text: string) => {
    return text.split('').map((char, i) => (
      <span key={i} className="char inline-block">
        {char === ' ' ? '\u00A0' : char}
      </span>
    ));
  };

  return (
    <section
      ref={sectionRef}
      className="relative py-32 bg-white overflow-hidden"
    >
      {/* Animated Background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent-blue rounded-full mix-blend-multiply filter blur-3xl animate-blob" />
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-accent-cyan rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000" />
        <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-primary-navy rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-4000" />
      </div>

      <div className="container-custom relative z-10">
        {/* Header */}
        <div className="text-center mb-20">
          <motion.span
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-block px-6 py-2 bg-accent-blue/10 backdrop-blur-md border border-accent-blue/20 text-accent-blue font-semibold rounded-full text-sm mb-6"
          >
            ✦ OUR EXPERTISE ✦
          </motion.span>
          <h2
            ref={titleRef}
            className="text-5xl md:text-7xl font-bold text-primary-navy mb-6 perspective-1000"
          >
            {splitText('Technology Solutions')}
          </h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="text-xl text-neutral-grey max-w-3xl mx-auto"
          >
            Zoraxo delivers cutting-edge solutions from CCTV to smart classrooms
          </motion.p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-6 gap-6 auto-rows-[280px]">
          {services.map((service) => {
            const gridClass =
              service.size === 'large'
                ? 'md:col-span-2 md:row-span-2 lg:col-span-3 lg:row-span-2'
                : service.size === 'medium'
                  ? 'md:col-span-2 lg:col-span-3'
                  : 'md:col-span-2 lg:col-span-2';

            return (
              <div
                key={service.id}
                ref={addToCardsRef}
                className={`opacity-0 ${gridClass}`}
              >
                <motion.div
                  whileHover={{ scale: 1.02, y: -5 }}
                  transition={{ duration: 0.4, ease: 'easeOut' }}
                  className="relative h-full group cursor-pointer"
                >
                  {/* Card Background with Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-br from-primary-navy to-primary-navy-light rounded-3xl opacity-95 group-hover:opacity-100 transition-opacity duration-500" />

                  {/* Glassmorphism Overlay */}
                  <div className="absolute inset-0 bg-accent-blue/5 backdrop-blur-sm rounded-3xl border border-accent-blue/20 group-hover:border-accent-cyan/50 transition-all duration-500" />

                  {/* Shine Effect */}
                  <div className="absolute inset-0 rounded-3xl overflow-hidden">
                    <div
                      className="absolute inset-0 bg-gradient-to-br from-accent-cyan/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform -translate-x-full group-hover:translate-x-full"
                      style={{
                        transition: 'transform 0.8s ease-in-out, opacity 0.5s',
                      }}
                    />
                  </div>

                  {/* Content */}
                  <div className="relative h-full p-8 flex flex-col justify-between">
                    <div>
                      <div className="inline-block px-3 py-1 bg-accent-cyan/20 backdrop-blur-md rounded-full text-accent-cyan text-xs font-semibold mb-4">
                        {service.subtitle}
                      </div>
                      <h3 className="text-3xl font-bold text-white mb-3 group-hover:scale-105 transition-transform duration-300">
                        {service.title}
                      </h3>
                      <p className="text-white/95 leading-relaxed">
                        {service.description}
                      </p>
                    </div>

                    {/* Arrow Icon */}
                    <motion.div
                      initial={{ x: 0, y: 0 }}
                      whileHover={{ x: 5, y: -5 }}
                      className="self-end"
                    >
                      <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center group-hover:bg-white/30 transition-colors duration-300">
                        <svg
                          className="w-6 h-6 text-white"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M17 8l4 4m0 0l-4 4m4-4H3"
                          />
                        </svg>
                      </div>
                    </motion.div>
                  </div>

                  {/* Floating Particles */}
                  <div className="absolute inset-0 overflow-hidden rounded-3xl pointer-events-none">
                    {[...Array(3)].map((_, i) => (
                      <motion.div
                        key={i}
                        className="absolute w-2 h-2 bg-white rounded-full opacity-0 group-hover:opacity-60"
                        animate={{
                          y: [0, -100],
                          x: [0, Math.random() * 50 - 25],
                          opacity: [0, 0.6, 0],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          delay: i * 0.4,
                          ease: 'easeOut',
                        }}
                        style={{
                          left: `${20 + i * 30}%`,
                          bottom: 0,
                        }}
                      />
                    ))}
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        {/* <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center mt-20"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="group relative px-10 py-5 bg-accent-blue text-white font-bold rounded-full text-lg overflow-hidden shadow-glow-blue"
          >
            <span className="relative z-10">Explore All Services</span>
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-accent-cyan to-accent-blue"
              initial={{ x: '-100%' }}
              whileHover={{ x: 0 }}
              transition={{ duration: 0.3 }}
            />
            <span className="relative z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-white absolute inset-0 flex items-center justify-center">
              Let's Talk →
            </span>
          </motion.button>
        </motion.div> */}
      </div>
    </section>
  );
}
