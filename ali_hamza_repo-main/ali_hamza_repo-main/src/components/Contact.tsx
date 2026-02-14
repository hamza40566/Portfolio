import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Mail, Phone, Linkedin, Send, MapPin } from 'lucide-react';

const Contact = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'hamza.ali40567@gmail.com',
      href: 'mailto:hamza.ali40567@gmail.com',
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '+92-305-4430911',
      href: 'tel:+923054430911',
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: 'Connect with me',
      href: 'https://linkedin.com',
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'Pakistan (Remote)',
      href: null,
    },
  ];

  return (
    <section id="contact" className="py-24 bg-gradient-to-b from-[#0A192F] to-[#112240] relative overflow-hidden">
      <div className="absolute inset-0">
        <motion.div
          className="absolute inset-0"
          animate={{
            backgroundPosition: ['0% 0%', '100% 100%'],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            repeatType: 'reverse',
          }}
          style={{
            backgroundImage: 'radial-gradient(circle at center, rgba(100, 255, 218, 0.03) 1px, transparent 1px)',
            backgroundSize: '50px 50px',
          }}
        />
      </div>

      <div ref={ref} className="max-w-6xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Get In <span className="text-[#64FFDA]">Touch</span>
          </h2>
          <div className="w-20 h-1 bg-[#64FFDA] mx-auto mb-6" />
          <p className="text-[#8892B0] text-lg max-w-2xl mx-auto">
            Have a project in mind? Let's discuss how I can help bring your ideas to life.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-2xl font-bold text-white mb-6">Let's Connect</h3>
            <p className="text-[#8892B0] mb-8 leading-relaxed">
              I'm always interested in hearing about new projects and opportunities. Whether you have a question or just want to say hi, feel free to reach out!
            </p>

            <div className="space-y-6">
              {contactInfo.map((item, index) => {
                const Icon = item.icon;
                const content = (
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.3 + index * 0.1 }}
                    whileHover={{ x: 10 }}
                    className="flex items-center gap-4 p-4 bg-[#112240] border border-[#64FFDA]/20 rounded-lg hover:border-[#64FFDA]/50 transition-all group"
                  >
                    <div className="w-12 h-12 bg-[#64FFDA]/10 rounded-lg flex items-center justify-center group-hover:bg-[#64FFDA]/20 transition-all">
                      <Icon className="text-[#64FFDA]" size={20} />
                    </div>
                    <div>
                      <div className="text-[#8892B0] text-sm">{item.label}</div>
                      <div className="text-white font-semibold">{item.value}</div>
                    </div>
                  </motion.div>
                );

                return item.href ? (
                  <a key={item.label} href={item.href} target="_blank" rel="noopener noreferrer">
                    {content}
                  </a>
                ) : (
                  <div key={item.label}>{content}</div>
                );
              })}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.8 }}
              className="mt-8 p-6 bg-gradient-to-r from-[#64FFDA]/10 to-[#FF6B9D]/10 border border-[#64FFDA]/30 rounded-lg"
            >
              <p className="text-white font-semibold mb-2">📍 Available for:</p>
              <ul className="text-[#8892B0] space-y-1">
                <li>• Full-time remote opportunities</li>
                <li>• Contract projects</li>
                <li>• Technical consulting</li>
                <li>• Freelance collaborations</li>
              </ul>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="relative">
                <motion.label
                  className={`absolute left-4 transition-all pointer-events-none ${
                    focusedField === 'name' || formData.name
                      ? 'top-0 text-xs text-[#64FFDA] bg-[#112240] px-2 -translate-y-1/2'
                      : 'top-1/2 -translate-y-1/2 text-[#8892B0]'
                  }`}
                  animate={{
                    top: focusedField === 'name' || formData.name ? 0 : '50%',
                    fontSize: focusedField === 'name' || formData.name ? '0.75rem' : '1rem',
                  }}
                >
                  Your Name
                </motion.label>
                <motion.input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  onFocus={() => setFocusedField('name')}
                  onBlur={() => setFocusedField(null)}
                  className="w-full px-4 py-4 bg-[#112240] border-2 border-[#64FFDA]/20 rounded-lg text-white focus:border-[#64FFDA] focus:outline-none transition-colors"
                  whileFocus={{ scale: 1.01 }}
                />
              </div>

              <div className="relative">
                <motion.label
                  className={`absolute left-4 transition-all pointer-events-none ${
                    focusedField === 'email' || formData.email
                      ? 'top-0 text-xs text-[#64FFDA] bg-[#112240] px-2 -translate-y-1/2'
                      : 'top-1/2 -translate-y-1/2 text-[#8892B0]'
                  }`}
                  animate={{
                    top: focusedField === 'email' || formData.email ? 0 : '50%',
                    fontSize: focusedField === 'email' || formData.email ? '0.75rem' : '1rem',
                  }}
                >
                  Your Email
                </motion.label>
                <motion.input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  onFocus={() => setFocusedField('email')}
                  onBlur={() => setFocusedField(null)}
                  className="w-full px-4 py-4 bg-[#112240] border-2 border-[#64FFDA]/20 rounded-lg text-white focus:border-[#64FFDA] focus:outline-none transition-colors"
                  whileFocus={{ scale: 1.01 }}
                />
              </div>

              <div className="relative">
                <motion.label
                  className={`absolute left-4 transition-all pointer-events-none ${
                    focusedField === 'message' || formData.message
                      ? 'top-0 text-xs text-[#64FFDA] bg-[#112240] px-2 -translate-y-1/2'
                      : 'top-6 text-[#8892B0]'
                  }`}
                  animate={{
                    top: focusedField === 'message' || formData.message ? 0 : '1.5rem',
                    fontSize: focusedField === 'message' || formData.message ? '0.75rem' : '1rem',
                  }}
                >
                  Your Message
                </motion.label>
                <motion.textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  onFocus={() => setFocusedField('message')}
                  onBlur={() => setFocusedField(null)}
                  rows={6}
                  className="w-full px-4 py-4 bg-[#112240] border-2 border-[#64FFDA]/20 rounded-lg text-white focus:border-[#64FFDA] focus:outline-none transition-colors resize-none"
                  whileFocus={{ scale: 1.01 }}
                />
              </div>

              <motion.button
                type="submit"
                className="w-full px-8 py-4 bg-[#FF6B9D] text-white rounded-lg font-semibold flex items-center justify-center gap-2 hover:bg-[#FF6B9D]/90 transition-all"
                whileHover={{ scale: 1.02, boxShadow: '0 0 30px rgba(255, 107, 157, 0.5)' }}
                whileTap={{ scale: 0.98 }}
              >
                <Send size={20} />
                Send Message
              </motion.button>
            </form>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1 }}
          className="mt-16 text-center"
        >
          <p className="text-[#8892B0] mb-4">Or find me on social media</p>
          <div className="flex justify-center gap-6">
            {[
              { icon: Linkedin, href: 'https://linkedin.com' },
              { icon: Mail, href: 'mailto:hamza.ali40567@gmail.com' },
            ].map((social, index) => {
              const Icon = social.icon;
              return (
                <motion.a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-[#112240] border border-[#64FFDA]/20 rounded-lg flex items-center justify-center text-[#8892B0] hover:text-[#64FFDA] hover:border-[#64FFDA]/50 transition-all"
                  whileHover={{ y: -5, scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Icon size={20} />
                </motion.a>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
