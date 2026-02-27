import { motion, useInView } from 'framer-motion';
import { useState, useEffect, useRef } from 'react';
import {
  FaDatabase,
  FaCheckCircle,
  FaPencilRuler,
  FaEnvelope,
} from 'react-icons/fa';

const ExperienceSection = () => {
  const [yearsCount, setYearsCount] = useState(0);
  const [itProgress, setItProgress] = useState(0);
  const [securityProgress, setSecurityProgress] = useState(0);
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true });

  // Animate counter from 0 to 24
  useEffect(() => {
    if (isInView && yearsCount < 24) {
      const timer = setTimeout(() => {
        setYearsCount((prev) => prev + 1);
      }, 120); // Slower increment
      return () => clearTimeout(timer);
    }
  }, [isInView, yearsCount]);

  // Animate progress bars
  useEffect(() => {
    if (isInView) {
      const itTimer = setTimeout(() => {
        if (itProgress < 98) setItProgress((prev) => Math.min(prev + 2, 98));
      }, 20);
      const securityTimer = setTimeout(() => {
        if (securityProgress < 90)
          setSecurityProgress((prev) => Math.min(prev + 2, 90));
      }, 20);
      return () => {
        clearTimeout(itTimer);
        clearTimeout(securityTimer);
      };
    }
  }, [isInView, itProgress, securityProgress]);

  const services = [
    {
      id: 1,
      title: 'Digital Data Analysis',
      description:
        "We'll match you to an entire remote team of incredible freelance talent",
      icon: FaDatabase,
      image: '/images/01(1).webp',
      hoverShape: '/images/shape-2.webp',
    },
    {
      id: 2,
      title: 'QA & Testing',
      description:
        "We'll match you to an entire remote team of incredible freelance talent",
      icon: FaCheckCircle,
      image: '/images/02.webp',
      hoverShape: '/images/shape-1(1).webp',
    },
    {
      id: 3,
      title: 'UI/UX Design',
      description:
        "We'll match you to an entire remote team of incredible freelance talent",
      icon: FaPencilRuler,
      image: '/images/03.webp',
      hoverShape: '/images/shape-2.webp',
    },
  ];

  return (
    <section ref={sectionRef} className="relative overflow-hidden min-h-screen">
      {/* First Div - Top Section with Split Background */}
      <div className="relative">
        {/* Background shape-1 (top half) */}
        <div className="absolute top-0 left-0 w-full h-1/2 bg-[#f6f8fb] -z-10">
          <div className="relative w-full h-full">
            <img
              src="/images/shape-1.webp"
              alt=""
              className="w-full h-full object-cover opacity-60"
            />
          </div>
        </div>

        {/* Background shape-14 (bottom half) */}
        <div className="absolute bottom-0 left-0 w-full h-1/2 bg-white -z-10">
          <div className="relative w-full h-full">
            <img
              src="/images/shape-14.webp"
              alt=""
              className="w-full h-full object-cover opacity-30"
            />
          </div>
        </div>

        <div className="container mx-auto px-4 md:px-12 lg:px-24 py-16">
          {/* Top Content - Years and Progress Bars */}
          <div className="grid md:grid-cols-2 gap-12 mb-20">
            {/* Left - Years Counter */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-4"
            >
              <h2 className="text-7xl lg:text-8xl font-bold text-accent-blue">
                {yearsCount}+
              </h2>
              <p className="text-sm text-gray-500 font-semibold">
                Years of Experience
              </p>
              <h3 className="text-2xl lg:text-3xl font-bold text-primary-navy mt-6">
                We run all kinds of IT
                <br />
                services that vow your success
              </h3>
            </motion.div>

            {/* Right - Progress Bars and Stats */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-8 flex flex-col justify-center"
            >
              <p className="text-gray-600 leading-relaxed">
                Accelerate innovation with world-class tech teams We'll match
                you to an entire remote technology
              </p>

              {/* IT Management Progress */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="font-semibold text-primary-navy">
                    IT Management
                  </span>
                  <span className="font-bold text-accent-blue">
                    {itProgress}%
                  </span>
                </div>
                <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-accent-blue rounded-full"
                    style={{ width: `${itProgress}%` }}
                    transition={{ duration: 0.1 }}
                  />
                </div>
              </div>

              {/* Data Security Progress */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="font-semibold text-primary-navy">
                    Data Security
                  </span>
                  <span className="font-bold text-accent-blue">
                    {securityProgress}%
                  </span>
                </div>
                <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-accent-blue rounded-full"
                    style={{ width: `${securityProgress}%` }}
                    transition={{ duration: 0.1 }}
                  />
                </div>
              </div>
            </motion.div>
          </div>

          {/* Second Div - Service Cards (Overlapping backgrounds) */}
          <div className="grid md:grid-cols-3 gap-8 -mb-32 relative z-10">
            {services.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="group"
              >
                <div className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500">
                  {/* Image */}
                  <div className="relative h-72 overflow-visible flex items-center justify-center bg-white">
                    <div className="w-full h-full flex items-center justify-center">
                      <img
                        src={service.image}
                        alt={service.title}
                        className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-700 rounded-2xl"
                        style={{ objectPosition: 'center' }}
                      />
                    </div>
                    {/* Hover Shape Overlay */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-500 pointer-events-none">
                      <img
                        src={service.hoverShape}
                        alt=""
                        className="w-full h-full object-contain"
                      />
                    </div>
                    {/* Icon Badge */}
                    <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-16 h-16 bg-accent-blue rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                      <service.icon className="text-white text-2xl" />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6 text-center pt-10 bg-white rounded-b-3xl">
                    <h3 className="text-xl font-bold text-primary-navy mb-3">
                      {service.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Third Div - Community CTA Section (Dark Blue) */}
      <div className="relative bg-primary-navy pt-48 pb-20 px-4 md:px-12 lg:px-24">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="relative w-full h-full">
            <img
              src="/images/world.webp"
              alt=""
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="container mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center space-y-6"
          >
            <p className="text-white/80 text-sm font-semibold tracking-wider uppercase">
              ABOUT OUR COMPANY
            </p>
            <h2 className="text-3xl lg:text-4xl xl:text-5xl font-bold text-white max-w-4xl mx-auto leading-tight">
              Technological Applications
              <br />
              Play a Role in Improving Our
              <br />
              Community
            </h2>
            <p className="text-white/70 max-w-2xl mx-auto leading-relaxed">
              In today's competitive business, the demand for efficient and
              cost-effective IT solutions has never been more critical.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-6">
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-accent-blue text-white font-semibold rounded-lg shadow-lg hover:bg-accent-blue-dark transition-colors"
              >
                Get Started Now
              </motion.a>

              <motion.a
                href="mailto:contact@zoraxo.in"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-3 px-6 py-4 bg-white/10 backdrop-blur-sm text-white font-semibold rounded-lg border border-white/20 hover:bg-white/20 transition-colors"
              >
                <div className="w-10 h-10 bg-accent-blue rounded-full flex items-center justify-center">
                  <FaEnvelope className="text-white" />
                </div>
                <span>contact@zoraxo.in</span>
              </motion.a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
