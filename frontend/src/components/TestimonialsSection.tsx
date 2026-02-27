import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaStar, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import type { Swiper as SwiperType } from 'swiper';
import { testimonialsContent } from '../config';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const TestimonialsSection = () => {
  const [swiperRef, setSwiperRef] = useState<SwiperType | null>(null);

  const testimonials = testimonialsContent.reviews;

  return (
    <section id="testimonials" className="relative py-20 overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute top-10 left-10 w-64 h-64 opacity-5">
        <div className="absolute inset-0 bg-gradient-to-br from-accent-blue to-accent-cyan rounded-full blur-3xl" />
      </div>
      <div className="absolute bottom-10 right-10 w-80 h-80 opacity-5">
        <div className="absolute inset-0 bg-gradient-to-tl from-accent-cyan to-accent-blue rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-block px-4 py-2 bg-accent-blue/10 rounded-full mb-4">
            <span className="text-accent-blue font-semibold text-sm tracking-wider">
              {testimonialsContent.badge}
            </span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-primary-navy mb-4">
            {testimonialsContent.title}
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            {testimonialsContent.subtitle}
          </p>
        </motion.div>

        {/* Testimonials Slider */}
        <div className="relative max-w-6xl mx-auto">
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            spaceBetween={30}
            slidesPerView={1}
            onSwiper={setSwiperRef}
            autoplay={{
              delay: 5000,
              disableOnInteraction: false,
            }}
            pagination={{
              clickable: true,
              el: '.testimonial-pagination',
            }}
            loop={true}
            className="testimonial-swiper"
          >
            {testimonials.map((testimonial) => (
              <SwiperSlide key={testimonial.id}>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5 }}
                  className="bg-white rounded-3xl shadow-xl p-8 lg:p-12"
                >
                  <div className="flex flex-col lg:flex-row items-center gap-8">
                    {/* Profile Image */}
                    <div className="flex-shrink-0">
                      <div className="relative w-48 h-48 rounded-2xl overflow-hidden border-4 border-accent-blue/20">
                        <img
                          src={testimonial.image}
                          alt={testimonial.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1 text-center lg:text-left">
                      {/* Star Rating */}
                      <div className="flex justify-center lg:justify-start gap-1 mb-4">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <FaStar key={i} className="text-yellow-400 text-xl" />
                        ))}
                      </div>

                      {/* Quote */}
                      <p className="text-gray-700 text-lg lg:text-xl leading-relaxed mb-6">
                        "{testimonial.text}"
                      </p>

                      {/* Client Info */}
                      <div>
                        <h5 className="text-xl font-bold text-primary-navy mb-1">
                          {testimonial.name}
                        </h5>
                        <span className="text-gray-500">
                          {testimonial.role}
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Custom Navigation Arrows */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => swiperRef?.slidePrev()}
              className="w-12 h-12 rounded-full border-2 border-primary-navy hover:bg-primary-navy hover:text-white text-primary-navy flex items-center justify-center transition-all duration-300"
            >
              <FaChevronLeft />
            </motion.button>

            {/* Pagination Dots */}
            <div className="testimonial-pagination flex gap-2" />

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => swiperRef?.slideNext()}
              className="w-12 h-12 rounded-full border-2 border-primary-navy hover:bg-primary-navy hover:text-white text-primary-navy flex items-center justify-center transition-all duration-300"
            >
              <FaChevronRight />
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
