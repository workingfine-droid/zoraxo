import { motion } from 'framer-motion';
import { FaArrowRight, FaCircle } from 'react-icons/fa';

const BlogSection = () => {
  const blogs = [
    {
      id: 1,
      category: 'Cloud Transformation',
      date: '15 February, 2026',
      title: 'How Zoraxo Enabled a Fortune 500 Cloud Migration',
      description:
        'Discover how Zoraxo Technologies led a seamless migration of a Fortune 500 company to a scalable, secure cloud infrastructure, reducing costs by 35% and boosting agility.',
      image: '/images/01(7).webp',
      link: '/blog/zoraxo-fortune500-cloud-migration',
    },
    {
      id: 2,
      category: 'AI & Automation',
      date: '2 February, 2026',
      title: 'Driving Business Growth with Zoraxo AI Solutions',
      description:
        'See how Zoraxo’s AI-driven automation platform helped a retail client increase operational efficiency and customer satisfaction, with real-world KPIs and insights.',
      image: '/images/02(5).webp',
      link: '/blog/zoraxo-ai-business-growth',
    },
    {
      id: 3,
      category: 'Digital Innovation',
      date: '20 January, 2026',
      title: 'Zoraxo’s Approach to Digital Transformation in Healthcare',
      description:
        'Explore Zoraxo’s digital transformation journey with a leading healthcare provider, implementing secure telemedicine and data analytics for better patient outcomes.',
      image: '/images/03(5).webp',
      link: '/blog/zoraxo-healthcare-digital-transformation',
    },
  ];

  return (
    <section className="relative py-20 bg-gray-50 overflow-hidden px-4 md:px-12 lg:px-24">
      {/* Background Decorations */}
      <div className="absolute top-20 right-10 w-64 h-64 opacity-10 pointer-events-none">
        <img
          src="/images/shape-5-black.webp"
          alt=""
          className="w-full h-full object-contain"
        />
      </div>
      <div className="absolute bottom-20 left-10 w-48 h-48 opacity-10 pointer-events-none">
        <img
          src="/images/shape-1.webp"
          alt=""
          className="w-full h-full object-contain"
        />
      </div>
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1200px] h-[600px] opacity-5 pointer-events-none">
        <img
          src="/images/shape-1(1).webp"
          alt=""
          className="w-full h-full object-contain"
        />
      </div>
      <div className="absolute bottom-0 left-0 w-96 h-96 opacity-5 pointer-events-none">
        <img
          src="/images/shape-14.webp"
          alt=""
          className="w-full h-full object-contain"
        />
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
              OUR BLOG
            </span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-primary-navy mb-4">
            Our Latest Insights & Blog
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Accelerate innovation with world-class tech teams We'll match you to
            an entire remote team of incredible
          </p>
        </motion.div>

        {/* Blog Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogs.map((blog, index) => (
            <motion.div
              key={blog.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="group"
            >
              <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500">
                {/* Image with custom shape and hover animation */}
                <div className="relative h-64 overflow-hidden">
                  <div
                    className="absolute inset-0 transition-transform duration-700 group-hover:translate-x-8"
                    style={{
                      clipPath:
                        'polygon(0% 0%, 100% 0%, 100% 85%, 80% 100%, 0% 100%)',
                    }}
                  >
                    <img
                      src={blog.image}
                      alt={blog.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  {/* Optionally, add shape-5-black as a background shape behind the image */}
                  {/* <div className="absolute top-0 left-0 w-24 h-24 opacity-20 pointer-events-none">
                                    <Image src="/images/shape-5-black.webp" alt="" fill className="object-contain" />
                                  </div> */}
                  {/* Meta Info */}
                  <div className="flex items-center gap-2 mb-4 text-sm">
                    <span className="text-accent-blue font-semibold">
                      {blog.category}
                    </span>
                    <FaCircle className="text-gray-300 text-xs" />
                    <span className="text-gray-500">{blog.date}</span>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-primary-navy mb-3 leading-tight group-hover:text-accent-blue transition-colors duration-300">
                    {blog.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    {blog.description}
                  </p>

                  {/* Read More Link */}
                  <a
                    href={blog.link}
                    className="inline-flex items-center gap-2 text-accent-blue font-semibold hover:gap-3 transition-all duration-300"
                  >
                    <span>Read More</span>
                    <FaArrowRight className="text-sm" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogSection;
