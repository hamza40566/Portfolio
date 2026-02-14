import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Brain, Zap, Rocket, Target } from 'lucide-react';

const AIInnovation = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const aiTools = [
    { name: 'ChatGPT', icon: '🤖', description: 'PRD Generation & Problem Solving' },
    { name: 'GitHub Copilot', icon: '🚀', description: 'Code Acceleration & Suggestions' },
    { name: 'Cursor AI', icon: '⚡', description: 'Intelligent Code Editing' },
    { name: 'Claude', icon: '🧠', description: 'Complex Reasoning & Architecture' },
  ];

  const benefits = [
    {
      icon: Zap,
      title: '40% Faster Delivery',
      description: 'Accelerated development cycles without compromising quality',
    },
    {
      icon: Target,
      title: 'Enhanced Accuracy',
      description: 'AI-powered code review and optimization for fewer bugs',
    },
    {
      icon: Brain,
      title: 'Intelligent Solutions',
      description: 'Leverage AI for architectural decisions and best practices',
    },
    {
      icon: Rocket,
      title: 'Rapid Prototyping',
      description: 'Quick MVP development and iterative improvements',
    },
  ];

  return (
    <section className="py-24 bg-gradient-to-br from-[#0A192F] via-[#112240] to-[#0A192F] relative overflow-hidden">
      <div className="absolute inset-0">
        <motion.div
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#64FFDA] rounded-full blur-3xl opacity-10"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.15, 0.1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#FF6B9D] rounded-full blur-3xl opacity-10"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.15, 0.1, 0.15],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      </div>

      <div ref={ref} className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.div
            className="inline-block mb-6"
            animate={{
              rotate: [0, 360],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: 'linear',
            }}
          >
            <Brain className="text-[#64FFDA] mx-auto" size={64} />
          </motion.div>

          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            AI-Augmented <span className="text-[#64FFDA]">Development</span>
          </h2>
          <div className="w-20 h-1 bg-[#64FFDA] mx-auto mb-6" />
          <p className="text-[#8892B0] text-xl max-w-3xl mx-auto leading-relaxed">
            Leveraging AI for PRD Generation, Code Optimization & Accelerated Delivery
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="bg-gradient-to-r from-[#64FFDA]/10 via-[#FF6B9D]/10 to-[#64FFDA]/10 border border-[#64FFDA]/30 rounded-2xl p-8 md:p-12 mb-16"
        >
          <p className="text-[#8892B0] text-lg leading-relaxed text-center max-w-4xl mx-auto mb-8">
            I integrate cutting-edge AI tools into my development workflow to enhance productivity, code quality, and innovation. This approach allows me to deliver enterprise-grade solutions faster while maintaining the highest standards of craftsmanship.
          </p>

          <div className="grid md:grid-cols-4 gap-6">
            {aiTools.map((tool, index) => (
              <motion.div
                key={tool.name}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3 + index * 0.1 }}
                whileHover={{ y: -10 }}
                className="relative group"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-[#64FFDA] to-[#FF6B9D] rounded-lg opacity-0 group-hover:opacity-20 blur-xl transition-opacity" />
                <div className="relative bg-[#112240] border border-[#64FFDA]/30 rounded-lg p-6 text-center hover:border-[#64FFDA]/60 transition-all">
                  <motion.div
                    className="text-5xl mb-3"
                    animate={{
                      scale: [1, 1.1, 1],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: index * 0.2,
                    }}
                  >
                    {tool.icon}
                  </motion.div>
                  <h3 className="text-white font-bold mb-2">{tool.name}</h3>
                  <p className="text-[#8892B0] text-sm">{tool.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
        >
          <h3 className="text-2xl md:text-3xl font-bold text-white text-center mb-12">
            The <span className="text-[#64FFDA]">Impact</span>
          </h3>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <motion.div
                  key={benefit.title}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.7 + index * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                  className="relative group"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-[#64FFDA]/20 to-[#FF6B9D]/20 rounded-lg opacity-0 group-hover:opacity-100 blur-lg transition-opacity" />
                  <div className="relative bg-[#112240] border border-[#64FFDA]/20 rounded-lg p-6 hover:border-[#64FFDA]/50 transition-all h-full">
                    <div className="w-12 h-12 bg-[#64FFDA]/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-[#64FFDA]/20 transition-all">
                      <Icon className="text-[#64FFDA]" size={24} />
                    </div>
                    <h4 className="text-white font-bold text-lg mb-2">{benefit.title}</h4>
                    <p className="text-[#8892B0]">{benefit.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1 }}
          className="mt-16 text-center"
        >
          <div className="inline-block bg-gradient-to-r from-[#64FFDA]/20 to-[#FF6B9D]/20 border-2 border-[#64FFDA]/30 rounded-full px-8 py-4">
            <p className="text-white text-lg font-semibold">
              🚀 Building the future with <span className="text-[#64FFDA]">AI-powered excellence</span>
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AIInnovation;
