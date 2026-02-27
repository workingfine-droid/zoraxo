import { motion } from 'framer-motion';
import { FaGlobe, FaAward } from 'react-icons/fa';
import { useState, useEffect } from 'react';

const WhyChooseUsSection = () => {
  const fullText = 'We provide truly prominent IT solutions for your success';
  const [displayedText, setDisplayedText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (currentIndex < fullText.length) {
      const timeout = setTimeout(() => {
        setDisplayedText((prev) => prev + fullText[currentIndex]);
        setCurrentIndex((prev) => prev + 1);
      }, 50); // Typing speed

      return () => clearTimeout(timeout);
    }
  }, [currentIndex, fullText]);

  return (
    <section className="relative py-20 px-4 md:px-12 lg:px-24 bg-white overflow-hidden">
      {/* Background world image */}
      <div className="absolute inset-0 opacity-5">
        <img
          src="/images/world.webp"
          alt=""
          className="w-full h-full object-cover"
        />
      </div>

      <div className="container mx-auto relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Side - Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative flex justify-center items-center min-h-[500px]"
          >
            {/* Rotating shape-2(1) behind - slower rotation */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 100, repeat: Infinity, ease: 'linear' }}
              className="absolute w-[400px] h-[400px] md:w-[500px] md:h-[500px]"
              style={{ opacity: 0.25 }}
            >
              <img
                src="/images/shape-2(1).webp"
                alt=""
                className="w-full h-full object-contain"
              />
            </motion.div>

            {/* Man image (01) */}
            <div className="relative w-[350px] h-[450px] md:w-[400px] md:h-[500px] z-10">
              <img
                src="/images/01.webp"
                alt="Professional"
                className="w-full h-full object-contain"
              />
            </div>
          </motion.div>

          {/* Right Side - Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            {/* Badge */}
            <div className="inline-block px-4 py-2 bg-accent-blue/10 rounded-full mb-4">
              <span className="text-accent-blue font-semibold text-sm tracking-wider">
                WHY CHOOSE US
              </span>
            </div>

            {/* Typing Animation Heading */}
            <h2 className="text-3xl lg:text-4xl xl:text-5xl font-bold text-primary-navy leading-tight min-h-[120px]">
              {displayedText}
              <span className="animate-pulse">|</span>
            </h2>

            {/* Description */}
            <p className="text-gray-600 leading-relaxed">
              Zoraxo is the partner of choice for many of the world's leading
              enterprises, SMEs and technology challengers. We help businesses
              elevate their value through custom software development, product
              design, QA and consultancy services.
            </p>

            {/* Features Grid */}
            <div className="grid sm:grid-cols-2 gap-6 mt-8">
              {/* Global Company */}
              <div className="space-y-3">
                <div className="w-16 h-16 bg-accent-blue/10 rounded-full flex items-center justify-center">
                  <FaGlobe className="text-accent-blue text-2xl" />
                </div>
                <h3 className="text-xl font-bold text-primary-navy">
                  Global Company
                </h3>
                <p className="text-gray-600 text-sm">
                  Our great team of more than to 1400 software experts member.
                </p>
              </div>

              {/* Award Wining */}
              <div className="space-y-3">
                <div className="w-16 h-16 bg-accent-blue/10 rounded-full flex items-center justify-center">
                  <FaAward className="text-accent-blue text-2xl" />
                </div>
                <h3 className="text-xl font-bold text-primary-navy">
                  Award Wining
                </h3>
                <p className="text-gray-600 text-sm">
                  Our great team of more than to 1400 software experts member.
                </p>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-6 mt-8 pt-8 border-t border-gray-200">
              <div>
                <h4 className="text-5xl font-bold text-accent-blue mb-2">
                  98%
                </h4>
                <p className="text-gray-600 text-sm">Customer Satisfaction</p>
              </div>
              <div>
                <h4 className="text-5xl font-bold text-accent-blue mb-2">
                  6795+
                </h4>
                <p className="text-gray-600 text-sm">Active Clients</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUsSection;
