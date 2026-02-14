import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Code2, Smartphone, Sparkles, Users } from 'lucide-react';

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const skills = [
    { name: 'React Native', level: 95 },
    { name: 'React.js', level: 95 },
    { name: 'Next.js', level: 90 },
    { name: 'Shopify', level: 90 },
    { name: 'TypeScript', level: 90 },
    { name: 'Node.js', level: 85 },
  ];

  const highlights = [
    { icon: Code2, label: '5+ Years', desc: 'Experience' },
    { icon: Smartphone, label: '50+', desc: 'Projects Delivered' },
    { icon: Sparkles, label: 'AI-Augmented', desc: 'Development' },
    { icon: Users, label: 'Global', desc: 'Collaboration' },
  ];

  return (
    <section id="about" className="py-24 bg-[#0A192F] relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#64FFDA] rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#FF6B9D] rounded-full blur-3xl" />
      </div>

      <div ref={ref} className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            About <span className="text-[#64FFDA]">Me</span>
          </h2>
          <div className="w-20 h-1 bg-[#64FFDA] mx-auto" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex justify-center"
          >
            <div className="relative">
              <motion.div
                className="absolute inset-0 rounded-full bg-gradient-to-r from-[#64FFDA] to-[#FF6B9D] opacity-75 blur-xl"
                animate={{
                  scale: [1, 1.1, 1],
                  rotate: [0, 180, 360],
                }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: 'linear',
                }}
              />
              <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full bg-gradient-to-br from-[#64FFDA]/20 to-[#FF6B9D]/20 backdrop-blur-sm border-4 border-[#64FFDA]/30 flex items-center justify-center">
                <div className="w-56 h-56 md:w-72 md:h-72 rounded-full bg-[#112240] flex items-center justify-center text-6xl">
                  👨‍💻
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-6"
          >
            <p className="text-[#8892B0] text-lg leading-relaxed">
              I'm a Senior Software Engineer with <span className="text-[#64FFDA] font-semibold">5+ years of experience</span> specializing in building exceptional digital experiences. My expertise spans across mobile development, modern web frameworks, and e-commerce solutions.
            </p>

            <p className="text-[#8892B0] text-lg leading-relaxed">
              I've successfully delivered projects for international clients, from <span className="text-[#64FFDA] font-semibold">flagship SaaS platforms</span> to high-converting sales funnels. My approach combines technical excellence with AI-augmented workflows, enabling faster delivery without compromising quality.
            </p>

            <p className="text-[#8892B0] text-lg leading-relaxed">
              I thrive in collaborative environments and have worked with teams across <span className="text-[#64FFDA] font-semibold">multiple time zones</span>, delivering scalable solutions that empower businesses to grow.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-4">
              {highlights.map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.6 + index * 0.1 }}
                  className="bg-[#112240]/50 backdrop-blur-sm border border-[#64FFDA]/20 rounded-lg p-4 hover:border-[#64FFDA]/50 transition-all"
                >
                  <item.icon className="text-[#64FFDA] mb-2" size={24} />
                  <div className="text-white font-bold text-xl">{item.label}</div>
                  <div className="text-[#8892B0] text-sm">{item.desc}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16"
        >
          <h3 className="text-2xl font-bold text-white mb-8 text-center">Core Skills</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skills.map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 1 + index * 0.1 }}
                className="bg-[#112240]/50 backdrop-blur-sm border border-[#64FFDA]/20 rounded-lg p-6 hover:border-[#64FFDA]/50 transition-all"
              >
                <div className="flex justify-between mb-2">
                  <span className="text-white font-semibold">{skill.name}</span>
                  <span className="text-[#64FFDA]">{skill.level}%</span>
                </div>
                <div className="w-full bg-[#0A192F] rounded-full h-2">
                  <motion.div
                    className="bg-gradient-to-r from-[#64FFDA] to-[#FF6B9D] h-2 rounded-full"
                    initial={{ width: 0 }}
                    animate={isInView ? { width: `${skill.level}%` } : {}}
                    transition={{ duration: 1, delay: 1.2 + index * 0.1 }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
