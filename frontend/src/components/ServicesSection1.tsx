import { motion } from 'framer-motion';
import { FaChartLine, FaCheckDouble, FaPalette } from 'react-icons/fa';

const ServicesSection1 = () => {
  const services = [
    {
      icon: <FaChartLine className="text-4xl" />,
      title: 'Digital Data Analysis',
      description:
        "We'll match you to an entire remote team of incredible freelance talent",
      image: '/service-1.jpg',
    },
    {
      icon: <FaCheckDouble className="text-4xl" />,
      title: 'QA & Testing',
      description:
        "We'll match you to an entire remote team of incredible freelance talent",
      image: '/service-2.jpg',
    },
    {
      icon: <FaPalette className="text-4xl" />,
      title: 'UI/UX Design',
      description:
        "We'll match you to an entire remote team of incredible freelance talent",
      image: '/service-3.jpg',
    },
  ];

  return (
    <section className="relative py-20 bg-gray-50 overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-32 h-32 bg-accent-blue rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-accent-cyan rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Left Side - Title & Experience */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="bg-white rounded-2xl p-8 shadow-lg inline-block mb-6">
              <h3 className="text-6xl font-bold text-primary-navy">
                <span className="text-accent-blue">24</span>+
              </h3>
              <p className="text-gray-600 mt-2">Years of Experience</p>
            </div>

            <h2 className="text-4xl lg:text-5xl font-bold text-primary-navy mb-6 leading-tight">
              We run all kinds of IT services that vow your success
            </h2>
          </motion.div>

          {/* Right Side - Progress Bars */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-center"
          >
            <h3 className="text-xl font-semibold text-primary-navy mb-8">
              Accelerate innovation with world-class tech teams We'll match you
              to an entire remote technology
            </h3>

            <div className="space-y-6">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-gray-700 font-medium">
                    IT Management
                  </span>
                  <span className="text-accent-blue font-bold">86%</span>
                </div>
                <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: '86%' }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.2 }}
                    className="h-full bg-gradient-to-r from-accent-blue to-accent-cyan rounded-full"
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-gray-700 font-medium">
                    Data Security
                  </span>
                  <span className="text-accent-blue font-bold">90%</span>
                </div>
                <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: '90%' }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.4 }}
                    className="h-full bg-gradient-to-r from-accent-blue to-accent-cyan rounded-full"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Service Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="group"
            >
              <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300">
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <div className="w-14 h-14 bg-accent-blue/10 rounded-lg flex items-center justify-center text-accent-blue mb-4 group-hover:bg-accent-blue group-hover:text-white transition-colors duration-300">
                    {service.icon}
                  </div>
                  <h4 className="text-xl font-bold text-primary-navy mb-3 group-hover:text-accent-blue transition-colors">
                    {service.title}
                  </h4>
                  <p className="text-gray-600 leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection1;
