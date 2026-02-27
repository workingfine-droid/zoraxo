import { motion } from 'framer-motion';
import { FaCheckCircle, FaPlay } from 'react-icons/fa';

const AboutSection1 = () => {
  return (
    <section className="relative py-20 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Images Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="relative h-64 rounded-lg overflow-hidden">
                  <img
                    src="/about-1.jpg"
                    alt="Team collaboration"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="relative h-48 rounded-lg overflow-hidden">
                  <img
                    src="/about-2.jpg"
                    alt="Technology workspace"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div className="pt-12">
                <div className="relative h-80 rounded-lg overflow-hidden">
                  <img
                    src="/about-3.jpg"
                    alt="Innovation lab"
                    className="w-full h-full object-cover"
                  />
                  {/* Video Play Button */}
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="absolute inset-0 flex items-center justify-center"
                  >
                    <div className="relative">
                      <div className="absolute inset-0 bg-accent-blue rounded-full animate-ping opacity-75" />
                      <div className="relative bg-white w-16 h-16 rounded-full flex items-center justify-center">
                        <FaPlay className="text-accent-blue ml-1" />
                      </div>
                    </div>
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:pl-8"
          >
            <div className="inline-block px-4 py-2 bg-accent-blue/10 rounded-full mb-4">
              <span className="text-accent-blue font-semibold text-sm tracking-wider">
                ABOUT OUR COMPANY
              </span>
            </div>

            <h2 className="text-4xl lg:text-5xl font-bold text-primary-navy mb-6 leading-tight">
              Highly Tailored Technology, Develop & Support Services.
            </h2>

            <p className="text-gray-600 mb-8 leading-relaxed">
              Accelerate innovation with world-class tech teams We'll match you
              to an entire remote team of incredible freelance talent for all
              your software development needs.
            </p>

            <ul className="space-y-4 mb-8">
              <li className="flex items-start gap-3">
                <FaCheckCircle className="text-accent-blue text-xl mt-1 flex-shrink-0" />
                <span className="text-gray-700">
                  Website & Mobile application design & Development
                </span>
              </li>
              <li className="flex items-start gap-3">
                <FaCheckCircle className="text-accent-blue text-xl mt-1 flex-shrink-0" />
                <span className="text-gray-700">
                  Dramatically re-engineer value added IT systems via mission
                </span>
              </li>
              <li className="flex items-start gap-3">
                <FaCheckCircle className="text-accent-blue text-xl mt-1 flex-shrink-0" />
                <span className="text-gray-700">
                  Professional User Experience & Interface researching
                </span>
              </li>
            </ul>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-primary-navy text-white rounded-lg font-semibold hover:bg-primary-navy/90 transition-colors"
              >
                More About Us
              </motion.button>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full overflow-hidden flex-shrink-0">
                  <img
                    src="/team-contact.jpg"
                    alt="Contact person"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <p className="text-sm text-gray-500">
                    Call to ask any question
                  </p>
                  <h4 className="text-lg font-bold text-primary-navy">
                    0123-456-7890
                  </h4>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection1;
