import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaArrowRight } from 'react-icons/fa';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import type { Swiper as SwiperType } from 'swiper';

import 'swiper/css';
import 'swiper/css/pagination';

const CaseStudiesSection = () => {
  const [_swiperRef, setSwiperRef] = useState<SwiperType | null>(null);

  const projects = [
    {
      id: 1,
      category: 'Analytics',
      title:
        'Becoming an Intelligent Enterprise with an Advanced Platform for Corporate Analytics',
      image: '/images/01(4).webp',
      link: '/projects/intelligent-enterprise-analytics',
    },
    {
      id: 2,
      category: 'Cloud',
      title: 'Powering Enterprise Intelligence with SAP Analytics on Cloud',
      image: '/images/02(3).webp',
      link: '/projects/sap-analytics-cloud',
    },
    {
      id: 3,
      category: 'Utilities',
      title:
        'Streamlining Natural Gas and Water Services for Everyday Customers',
      image: '/images/03(3).webp',
      link: '/projects/natural-gas-water-services',
    },
  ];

  return (
    <section className="relative py-20 bg-gray-50 overflow-hidden">
      {/* Background Shape */}
      <div className="absolute top-20 right-10 w-96 h-96 opacity-5">
        <div className="absolute inset-0 bg-gradient-to-br from-accent-blue to-accent-cyan rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4">
        {/* Section Header - Centered */}
        <div className="flex flex-col items-center text-center gap-4 mb-12">
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <div className="inline-block px-4 py-2 bg-accent-blue/10 rounded-full mb-4">
              <span className="text-accent-blue font-semibold text-sm tracking-wider">
                LATEST CASE STUDY
              </span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-primary-navy mb-4">
              Introduce Our Projects
            </h2>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-gray-600 max-w-xl mx-auto"
            >
              SMEs and technology challengers. We help businesses elevate their
              value through custom software development
            </motion.p>
          </motion.div>
        </div>
      </div>

      {/* Projects Slider */}
      <div className="relative">
        <Swiper
          modules={[Autoplay, Pagination]}
          spaceBetween={24}
          slidesPerView={1}
          onSwiper={setSwiperRef}
          autoplay={{
            delay: 3500,
            disableOnInteraction: false,
            reverseDirection: false,
          }}
          pagination={{
            clickable: true,
            el: '.case-study-pagination',
          }}
          loop={true}
          breakpoints={{
            640: {
              slidesPerView: 1.5,
            },
            768: {
              slidesPerView: 2,
            },
            1024: {
              slidesPerView: 2.5,
            },
            1280: {
              slidesPerView: 3,
            },
          }}
          className="case-study-swiper !px-4 lg:!px-8"
        >
          {projects.map((project, index) => (
            <SwiperSlide key={project.id}>
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group"
              >
                <div className="relative rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 bg-white/60 backdrop-blur-md border border-white/30 group">
                  {/* Floating Animated Shape */}
                  <motion.div
                    className="absolute -top-6 -right-6 w-16 h-16 bg-accent-blue/20 rounded-full z-20 backdrop-blur-md border-2 border-accent-blue/30"
                    animate={{ y: [0, 10, 0] }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  />
                  {/* Image */}
                  <div className="relative h-72 overflow-visible flex items-center justify-center">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 rounded-2xl shadow-lg"
                      style={{ objectPosition: 'center' }}
                    />
                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-primary-navy/90 via-primary-navy/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl" />
                  </div>

                  {/* Content */}
                  <div className="p-6 bg-primary-navy/80 backdrop-blur-lg rounded-b-3xl">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <span className="text-accent-blue text-xs font-bold tracking-wider mb-2 block">
                          {project.category}
                        </span>
                        <h4 className="text-white text-xl font-bold group-hover:text-accent-blue transition-colors duration-300">
                          {project.title}
                        </h4>
                      </div>
                      <motion.a
                        href={project.link}
                        whileHover={{ scale: 1.15, rotate: -20 }}
                        whileTap={{ scale: 0.95 }}
                        className="w-12 h-12 rounded-full bg-white/20 hover:bg-accent-blue flex items-center justify-center text-white transition-all duration-300 flex-shrink-0 shadow-lg border border-white/20"
                        animate={{ y: [0, -4, 0] }}
                        transition={{
                          duration: 1.2,
                          repeat: Infinity,
                          repeatType: 'reverse',
                          ease: 'easeInOut',
                        }}
                      >
                        <FaArrowRight className="text-lg" />
                      </motion.a>
                    </div>
                  </div>
                  {/* Glow on hover */}
                  <div className="absolute inset-0 pointer-events-none rounded-3xl group-hover:shadow-[0_0_40px_10px_rgba(0,168,255,0.15)] transition-all duration-500" />
                </div>
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Pagination Dots */}
        <div className="case-study-pagination flex justify-center gap-2 mt-12" />
      </div>
    </section>
  );
};

export default CaseStudiesSection;
