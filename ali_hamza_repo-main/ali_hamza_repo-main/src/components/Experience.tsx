import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Briefcase, Calendar, ChevronDown, ChevronUp } from 'lucide-react';

const Experience = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const experiences = [
    {
      company: 'Senior Software Engineer',
      role: 'Freelance & Contract',
      period: '2019 - Present',
      location: 'Remote (Global Clients)',
      achievements: [
        'Led development of flagship Shopify SaaS platform serving 1000+ merchants',
        'Architected and delivered 50+ cross-platform mobile and web applications',
        'Implemented AI-augmented workflows reducing development time by 40%',
        'Managed international client relationships across multiple time zones',
        'Mentored junior developers and conducted code reviews',
      ],
      technologies: ['React Native', 'Next.js', 'Shopify', 'Node.js', 'TypeScript'],
    },
    {
      company: 'Mobile App Developer',
      role: 'E-commerce & SaaS Projects',
      period: '2020 - 2023',
      location: 'Remote',
      achievements: [
        'Built Dashboard Earth: home appliance service management platform',
        'Developed Maine Community Power solar energy management system',
        'Created custom Shopify themes for million-dollar brands (Pier1, Dressbarn)',
        'Optimized app performance resulting in 50% faster load times',
        'Implemented real-time features with WebSocket and Firebase',
      ],
      technologies: ['React Native', 'Firebase', 'Shopify API', 'Redux', 'REST APIs'],
    },
    {
      company: 'Full Stack Developer',
      role: 'Web Development & Funnels',
      period: '2019 - 2021',
      location: 'Remote',
      achievements: [
        'Designed and launched high-converting sales funnels with 40%+ conversion rates',
        'Built responsive landing pages with Bootstrap 5 and custom CSS',
        'Integrated payment gateways and CRM systems',
        'Collaborated with marketing teams to optimize user journeys',
        'Maintained and updated legacy codebases',
      ],
      technologies: ['ClickFunnels', 'Bootstrap 5', 'JavaScript', 'PHP', 'MySQL'],
    },
    {
      company: 'Junior Developer',
      role: 'Early Career Projects',
      period: '2018 - 2019',
      location: 'Pakistan',
      achievements: [
        'Contributed to various web development projects',
        'Learned modern frontend frameworks and best practices',
        'Built portfolio of personal projects and client work',
        'Established foundation in React.js and Node.js',
      ],
      technologies: ['React.js', 'HTML/CSS', 'JavaScript', 'Git'],
    },
  ];

  return (
    <section id="experience" className="py-24 bg-gradient-to-b from-[#112240] to-[#0A192F] relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-1/2 right-1/3 w-96 h-96 bg-[#64FFDA] rounded-full blur-3xl" />
      </div>

      <div ref={ref} className="max-w-6xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Work <span className="text-[#64FFDA]">Experience</span>
          </h2>
          <div className="w-20 h-1 bg-[#64FFDA] mx-auto mb-6" />
          <p className="text-[#8892B0] text-lg max-w-2xl mx-auto">
            My professional journey building impactful solutions for global clients
          </p>
        </motion.div>

        <div className="relative">
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#64FFDA] via-[#FF6B9D] to-[#64FFDA]" />

          {experiences.map((exp, index) => {
            const isExpanded = expandedIndex === index;
            const isLeft = index % 2 === 0;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className={`relative mb-12 ${isLeft ? 'md:pr-1/2' : 'md:pl-1/2 md:ml-auto'} pl-20 md:pl-0 md:pr-0`}
              >
                <div className={`md:w-[calc(50%-3rem)] ${isLeft ? 'md:ml-0' : 'md:ml-auto'}`}>
                  <motion.div
                    className="relative bg-[#112240] rounded-lg border border-[#64FFDA]/20 hover:border-[#64FFDA]/50 transition-all overflow-hidden group"
                    whileHover={{ scale: 1.02 }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-[#64FFDA]/5 to-[#FF6B9D]/5 opacity-0 group-hover:opacity-100 transition-opacity" />

                    <div className="relative p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="text-xl font-bold text-white mb-1 group-hover:text-[#64FFDA] transition-colors">
                            {exp.company}
                          </h3>
                          <p className="text-[#64FFDA] font-semibold mb-2">{exp.role}</p>
                          <div className="flex flex-wrap gap-3 text-[#8892B0] text-sm">
                            <span className="flex items-center gap-1">
                              <Calendar size={14} />
                              {exp.period}
                            </span>
                            <span className="flex items-center gap-1">
                              <Briefcase size={14} />
                              {exp.location}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-2 mb-4">
                        {exp.achievements.slice(0, isExpanded ? undefined : 2).map((achievement, i) => (
                          <motion.div
                            key={i}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.1 * i }}
                            className="flex items-start gap-2 text-[#8892B0]"
                          >
                            <span className="text-[#64FFDA] mt-1.5">▹</span>
                            <span>{achievement}</span>
                          </motion.div>
                        ))}
                      </div>

                      {exp.achievements.length > 2 && (
                        <motion.button
                          onClick={() => setExpandedIndex(isExpanded ? null : index)}
                          className="text-[#64FFDA] text-sm font-semibold flex items-center gap-1 hover:gap-2 transition-all mb-4"
                          whileHover={{ x: 5 }}
                        >
                          {isExpanded ? (
                            <>
                              Show Less <ChevronUp size={16} />
                            </>
                          ) : (
                            <>
                              Show More <ChevronDown size={16} />
                            </>
                          )}
                        </motion.button>
                      )}

                      <div className="flex flex-wrap gap-2">
                        {exp.technologies.map((tech) => (
                          <motion.span
                            key={tech}
                            className="text-xs px-3 py-1 bg-[#64FFDA]/10 text-[#64FFDA] rounded-full border border-[#64FFDA]/30"
                            whileHover={{ scale: 1.05 }}
                          >
                            {tech}
                          </motion.span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                </div>

                <motion.div
                  className={`absolute top-8 ${isLeft ? 'md:right-[-1.5rem]' : 'md:left-[-1.5rem]'} left-6 md:left-auto md:right-auto w-6 h-6 bg-[#64FFDA] rounded-full border-4 border-[#0A192F] z-10`}
                  initial={{ scale: 0 }}
                  animate={isInView ? { scale: 1 } : {}}
                  transition={{ delay: index * 0.2 + 0.3 }}
                  whileHover={{ scale: 1.5, boxShadow: '0 0 20px rgba(100, 255, 218, 0.8)' }}
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Experience;
