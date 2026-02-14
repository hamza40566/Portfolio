import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Smartphone, Globe, Server, ShoppingCart, Wrench, Sparkles } from 'lucide-react';

const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [activeCategory, setActiveCategory] = useState('frontend');

  const categories = [
    { id: 'frontend', name: 'Frontend', icon: Globe },
    { id: 'mobile', name: 'Mobile', icon: Smartphone },
    { id: 'backend', name: 'Backend', icon: Server },
    { id: 'ecommerce', name: 'E-commerce', icon: ShoppingCart },
    { id: 'tools', name: 'Tools & DevOps', icon: Wrench },
    { id: 'ai', name: 'AI-Augmented', icon: Sparkles },
  ];

  const skillsByCategory = {
    frontend: [
      { name: 'React.js', level: 95 },
      { name: 'Next.js', level: 90 },
      { name: 'TypeScript', level: 90 },
      { name: 'Tailwind CSS', level: 95 },
      { name: 'Redux', level: 85 },
      { name: 'Framer Motion', level: 85 },
    ],
    mobile: [
      { name: 'React Native', level: 95 },
      { name: 'iOS Development', level: 85 },
      { name: 'Android Development', level: 85 },
      { name: 'Expo', level: 90 },
      { name: 'Mobile UI/UX', level: 90 },
      { name: 'Push Notifications', level: 85 },
    ],
    backend: [
      { name: 'Node.js', level: 85 },
      { name: 'Express.js', level: 85 },
      { name: 'PostgreSQL', level: 80 },
      { name: 'MongoDB', level: 80 },
      { name: 'REST APIs', level: 90 },
      { name: 'GraphQL', level: 75 },
    ],
    ecommerce: [
      { name: 'Shopify', level: 90 },
      { name: 'Liquid', level: 85 },
      { name: 'Shopify API', level: 90 },
      { name: 'Payment Integration', level: 85 },
      { name: 'ClickFunnels', level: 80 },
      { name: 'WooCommerce', level: 75 },
    ],
    tools: [
      { name: 'Git & GitHub', level: 90 },
      { name: 'Docker', level: 75 },
      { name: 'CI/CD', level: 80 },
      { name: 'Vercel', level: 85 },
      { name: 'AWS', level: 70 },
      { name: 'Firebase', level: 80 },
    ],
    ai: [
      { name: 'ChatGPT Integration', level: 90 },
      { name: 'GitHub Copilot', level: 90 },
      { name: 'Cursor AI', level: 85 },
      { name: 'AI-Assisted Coding', level: 90 },
      { name: 'PRD Generation', level: 85 },
      { name: 'Code Optimization', level: 85 },
    ],
  };

  return (
    <section id="skills" className="py-24 bg-[#0A192F] relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute bottom-1/3 left-1/4 w-96 h-96 bg-[#FF6B9D] rounded-full blur-3xl" />
      </div>

      <div ref={ref} className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Technical <span className="text-[#64FFDA]">Skills</span>
          </h2>
          <div className="w-20 h-1 bg-[#64FFDA] mx-auto mb-6" />
          <p className="text-[#8892B0] text-lg max-w-2xl mx-auto">
            A comprehensive toolkit for building modern, scalable applications
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {categories.map((category, index) => {
            const Icon = category.icon;
            return (
              <motion.button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-6 py-3 rounded-lg font-semibold transition-all flex items-center gap-2 ${
                  activeCategory === category.id
                    ? 'bg-[#64FFDA] text-[#0A192F]'
                    : 'bg-[#112240] text-[#8892B0] border border-[#64FFDA]/20 hover:border-[#64FFDA]/50'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.3 + index * 0.05 }}
              >
                <Icon size={18} />
                {category.name}
              </motion.button>
            );
          })}
        </motion.div>

        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {skillsByCategory[activeCategory as keyof typeof skillsByCategory].map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              className="relative group"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-[#64FFDA] to-[#FF6B9D] rounded-lg opacity-0 group-hover:opacity-20 blur-xl transition-opacity" />
              <div className="relative bg-[#112240] backdrop-blur-sm border border-[#64FFDA]/20 rounded-lg p-6 hover:border-[#64FFDA]/50 transition-all">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-white font-semibold">{skill.name}</span>
                  <motion.span
                    className="text-[#64FFDA] font-bold"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 + index * 0.05 }}
                  >
                    {skill.level}%
                  </motion.span>
                </div>
                <div className="w-full bg-[#0A192F] rounded-full h-2 overflow-hidden">
                  <motion.div
                    className="h-2 rounded-full bg-gradient-to-r from-[#64FFDA] to-[#FF6B9D]"
                    initial={{ width: 0 }}
                    animate={{ width: `${skill.level}%` }}
                    transition={{ duration: 1, delay: 0.3 + index * 0.05, ease: 'easeOut' }}
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {activeCategory === 'ai' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-12 bg-gradient-to-r from-[#64FFDA]/10 to-[#FF6B9D]/10 border border-[#64FFDA]/30 rounded-lg p-8 text-center"
          >
            <Sparkles className="text-[#64FFDA] mx-auto mb-4" size={48} />
            <h3 className="text-2xl font-bold text-white mb-4">AI-Augmented Development Workflow</h3>
            <p className="text-[#8892B0] text-lg max-w-3xl mx-auto">
              I leverage cutting-edge AI tools to accelerate development cycles, optimize code quality, and deliver projects 40% faster while maintaining the highest standards of craftsmanship.
            </p>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default Skills;
