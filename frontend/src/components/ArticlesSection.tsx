import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const articles = [
  {
    category: 'AI & Machine Learning',
    title: 'The Future of Generative AI in Enterprise Solutions',
    preview:
      'Exploring how generative AI is reshaping business processes and creating new opportunities for innovation...',
  },
  {
    category: 'Cloud Computing',
    title: 'Multi-Cloud Strategy: Best Practices for 2026',
    preview:
      'Learn how to optimize your cloud infrastructure across multiple providers for maximum efficiency...',
  },
  {
    category: 'Digital Transformation',
    title: 'Accelerating Digital Transformation in Traditional Industries',
    preview:
      'Strategies for implementing successful digital transformation initiatives in established enterprises...',
  },
];

export default function ArticlesSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(cardsRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const addToCardsRef = (el: HTMLDivElement | null) => {
    if (el && !cardsRef.current.includes(el)) {
      cardsRef.current.push(el);
    }
  };

  return (
    <section id="blog" ref={sectionRef} className="section-padding bg-white">
      <div className="container-custom">
        <div className="text-center mb-16">
          <span className="text-sm font-semibold text-accent-blue uppercase tracking-wider">
            OUR BLOG
          </span>
          <h2 className="text-section-title font-bold text-primary-navy mt-4">
            Recent Articles & Insights
          </h2>
          <p className="text-large-text text-neutral-grey mt-4 max-w-3xl mx-auto">
            Stay updated with the latest trends in technology and digital
            transformation
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article, index) => (
            <motion.div
              key={index}
              ref={addToCardsRef}
              whileHover={{ y: -4, scale: 1.02 }}
              className="bg-white rounded-2xl shadow-soft hover:shadow-soft-lg transition-all duration-300 overflow-hidden opacity-0 translate-y-8"
            >
              {/* Image Placeholder */}
              <div className="h-56 bg-gradient-to-br from-neutral-light-grey to-neutral-grey overflow-hidden">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.5 }}
                  className="w-full h-full bg-gradient-to-br from-primary-navy/20 to-accent-blue/20"
                />
              </div>

              {/* Content */}
              <div className="p-6 space-y-4">
                <span className="text-xs font-semibold text-accent-blue uppercase tracking-wider">
                  {article.category}
                </span>
                <h3 className="text-xl font-bold text-primary-navy leading-tight">
                  {article.title}
                </h3>
                <p className="text-neutral-grey leading-relaxed">
                  {article.preview}
                </p>
                <div className="pt-4">
                  <motion.a
                    href="#"
                    className="inline-flex items-center space-x-2 text-accent-blue font-semibold hover:text-accent-electric transition-colors group"
                  >
                    <span>Read More</span>
                    <motion.span
                      className="inline-block"
                      whileHover={{ x: 4 }}
                      transition={{ duration: 0.3 }}
                    >
                      →
                    </motion.span>
                  </motion.a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
