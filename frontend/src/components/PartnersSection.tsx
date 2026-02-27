import { useRef } from 'react';
import { motion } from 'framer-motion';

const clients = [
  { name: 'Client 1', logo: '/images/tlogo1.webp' },
  { name: 'Client 2', logo: '/images/tlogo2.webp' },
  { name: 'Client 3', logo: '/images/tlogo3.webp' },
  { name: 'Client 4', logo: '/images/tlogo4.webp' },
  { name: 'Client 5', logo: '/images/tlogo5.webp' },
  { name: 'Client 6', logo: '/images/tlogo6.webp' },
  { name: 'Client 7', logo: '/images/tlogo7.webp' },
];

export default function PartnersSection() {
  const marqueeRef = useRef<HTMLDivElement>(null);

  return (
    <section className="py-20 bg-neutral-light-grey overflow-hidden">
      <div className="container-custom">
        <div className="text-center mb-16">
          {/* <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-2 bg-accent-blue/10 rounded-full text-accent-blue font-semibold text-sm mb-4"
          >
            OUR CLIENTS
          </motion.span> */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-primary-navy mb-4"
          >
            Trusted Partners
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-neutral-grey max-w-2xl mx-auto"
          >
            Leading organizations trust Zoraxo for transformative technology
            solutions
          </motion.p>
        </div>

        {/* Marquee Container */}
        <div className="relative overflow-hidden w-full">
          {/* Gradient Overlays */}
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-neutral-light-grey to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-neutral-light-grey to-transparent z-10 pointer-events-none" />

          {/* Marquee Track */}
          <div
            ref={marqueeRef}
            className="flex min-w-[200%] items-center gap-12 animate-marquee-reverse"
            onMouseEnter={() => {
              if (marqueeRef.current) {
                marqueeRef.current.style.animationPlayState = 'paused';
              }
            }}
            onMouseLeave={() => {
              if (marqueeRef.current) {
                marqueeRef.current.style.animationPlayState = 'running';
              }
            }}
          >
            {/* Render clients twice for seamless loop */}
            {[...clients, ...clients].map((client, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.1, y: -8 }}
                className="flex-shrink-0 w-40 h-32 bg-white rounded-2xl flex items-center justify-center shadow-soft hover:shadow-soft-lg transition-all duration-300 cursor-pointer p-6 group"
              >
                <div className="relative w-full h-full grayscale group-hover:grayscale-0 transition-all duration-300">
                  <img
                    src={client.logo}
                    alt={client.name}
                    className="w-full h-full object-contain"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
