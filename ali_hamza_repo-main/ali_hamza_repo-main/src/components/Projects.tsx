import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { ExternalLink, Github } from 'lucide-react';

const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const projects = [
    {
      title: 'Shopify Mobile SaaS Platform',
      description: 'Flagship SaaS product converting Shopify stores into native mobile apps. Empowered non-technical merchants to build custom storefronts with drag-and-drop functionality.',
      tags: ['React Native', 'Node.js', 'Shopify API', 'Redux'],
      gradient: 'from-[#64FFDA]/20 to-[#0A192F]',
    },
    {
      title: 'Maine Community Power',
      description: 'Solar energy management platform with custom ERP backend integration. Built with Next.js for optimal performance and seamless Odoo integration.',
      tags: ['Next.js', 'Odoo', 'TypeScript', 'Solar Energy'],
      gradient: 'from-[#FF6B9D]/20 to-[#0A192F]',
    },
    {
      title: 'Dashboard Earth',
      description: 'Home appliance service management application with real-time tracking. Features comprehensive admin dashboard and mobile app for field technicians.',
      tags: ['React Native', 'Admin Dashboard', 'Real-time', 'Firebase'],
      gradient: 'from-[#64FFDA]/20 to-[#0A192F]',
    },
    {
      title: 'E-commerce Solutions',
      description: 'Million-dollar brand store customization and maintenance for Pier1 and Dressbarn. Custom Shopify themes with advanced features and performance optimization.',
      tags: ['Shopify', 'Liquid', 'Custom Themes', 'Performance'],
      gradient: 'from-[#FF6B9D]/20 to-[#0A192F]',
    },
    {
      title: 'High-Converting Sales Funnels',
      description: 'Lead generation funnels across multiple platforms including ClickFunnels and custom solutions. Achieved 40%+ conversion rate improvements.',
      tags: ['ClickFunnels', 'Bootstrap 5', 'Landing Pages', 'Conversion'],
      gradient: 'from-[#64FFDA]/20 to-[#0A192F]',
    },
    {
      title: 'Cross-Platform Mobile Apps',
      description: 'Suite of React Native applications with shared codebase, reducing development time by 60% while maintaining native performance and UX.',
      tags: ['React Native', 'iOS', 'Android', 'Cross-Platform'],
      gradient: 'from-[#FF6B9D]/20 to-[#0A192F]',
    },
  ];

  return (
    <section id="projects" className="py-24 bg-gradient-to-b from-[#0A192F] to-[#112240] relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-[#64FFDA] rounded-full blur-3xl" />
      </div>

      <div ref={ref} className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Featured <span className="text-[#64FFDA]">Projects</span>
          </h2>
          <div className="w-20 h-1 bg-[#64FFDA] mx-auto mb-6" />
          <p className="text-[#8892B0] text-lg max-w-2xl mx-auto">
            A selection of projects that showcase my expertise in building scalable, user-centric applications
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="group relative"
            >
              <div className="relative bg-[#112240] rounded-lg overflow-hidden border border-[#64FFDA]/20 hover:border-[#64FFDA]/50 transition-all duration-300 h-full">
                <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />

                <div className="relative p-6 h-full flex flex-col">
                  <div className="flex justify-between items-start mb-4">
                    <div className="w-12 h-12 rounded-lg bg-[#64FFDA]/10 flex items-center justify-center">
                      <motion.div
                        animate={{ rotate: [0, 360] }}
                        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                      >
                        📱
                      </motion.div>
                    </div>
                    <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <motion.a
                        href="#"
                        whileHover={{ scale: 1.2 }}
                        className="text-[#8892B0] hover:text-[#64FFDA]"
                      >
                        <Github size={20} />
                      </motion.a>
                      <motion.a
                        href="#"
                        whileHover={{ scale: 1.2 }}
                        className="text-[#8892B0] hover:text-[#64FFDA]"
                      >
                        <ExternalLink size={20} />
                      </motion.a>
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-[#64FFDA] transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-[#8892B0] mb-4 flex-grow leading-relaxed">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mt-auto">
                    {project.tags.map((tag) => (
                      <motion.span
                        key={tag}
                        className="text-xs px-3 py-1 bg-[#64FFDA]/10 text-[#64FFDA] rounded-full border border-[#64FFDA]/30"
                        whileHover={{ scale: 1.05 }}
                      >
                        {tag}
                      </motion.span>
                    ))}
                  </div>

                  <motion.button
                    className="mt-4 w-full py-2 bg-transparent border border-[#64FFDA] text-[#64FFDA] rounded opacity-0 group-hover:opacity-100 transition-opacity"
                    whileHover={{ backgroundColor: 'rgba(100, 255, 218, 0.1)' }}
                  >
                    View Details
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
