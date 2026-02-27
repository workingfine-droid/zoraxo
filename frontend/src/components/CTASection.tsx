import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function CTASection() {
  return (
    <section className="relative py-24 px-4 md:px-12 lg:px-24 flex justify-center items-center bg-[#f6f8fb] overflow-hidden">
      {/* Outer background shape-1 */}
      <img
        src="/images/shape-1.webp"
        alt="Shape 1"
        className="absolute inset-0 w-full h-full object-cover opacity-60 pointer-events-none"
      />

      {/* CTA Card (blue) */}
      <div className="relative z-10 bg-primary-navy rounded-3xl p-12 md:p-16 flex flex-col md:flex-row items-center justify-between w-full max-w-5xl shadow-xl overflow-hidden">
        {/* Blue card background shapes */}
        <img
          src="/images/shape-13.webp"
          alt="Shape 13"
          className="absolute top-0 left-0 w-full h-full object-contain opacity-20 pointer-events-none"
        />
        <img
          src="/images/shape-14.webp"
          alt="Shape 14"
          className="absolute bottom-0 left-0 w-full h-full object-contain opacity-15 pointer-events-none"
        />
        <img
          src="/images/world.webp"
          alt="World map"
          className="absolute inset-0 w-full h-full object-cover opacity-60 pointer-events-none"
        />

        {/* Left: Text */}
        <div className="flex-1 text-white text-center md:text-left relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-block px-4 py-2 bg-accent-blue/20 rounded-full mb-6">
              <span className="text-accent-blue font-semibold text-sm tracking-wider">
                START WITH US
              </span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">
              We’re Delivering Best
              <br />
              Customer Experience
            </h2>
            <a
              href="#contact"
              className="inline-block mt-4 px-8 py-4 bg-accent-blue text-white font-semibold rounded-lg shadow-lg hover:bg-accent-blue-dark transition-colors text-lg"
            >
              Get Started Now
            </a>
          </motion.div>
        </div>

        {/* Right: 01 image, shape-2(2) behind, both behind man */}
        <div className="relative flex-1 flex justify-center items-end mt-10 md:mt-0 min-w-[260px] min-h-[320px]">
          {/* shape-2(2) behind 01 */}
          <img
            src="/images/shape-2(2).webp"
            alt="Shape 2(2)"
            className="absolute bottom-0 left-1/2 -translate-x-1/2 w-80 h-80 md:w-[380px] md:h-[380px] object-contain z-0 pointer-events-none"
          />
          {/* 01 image behind man */}
          <img
            src="/images/01.webp"
            alt="01"
            className="absolute bottom-0 left-1/2 -translate-x-1/2 w-72 h-72 md:w-80 md:h-80 object-contain z-10 pointer-events-none"
          />
        </div>
      </div>
    </section>
  );
}
