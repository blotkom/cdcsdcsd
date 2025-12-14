import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Cpu, GraduationCap, Network, Server, Wifi } from 'lucide-react';

const services = [
  {
    category: "Consultancy Services",
    items: [
      { 
        title: "Artificial Intelligence", 
        desc: "Expert guidance on AI strategies and implementation for various industries including healthcare and finance.", 
        icon: Brain 
      },
      { 
        title: "AI Hardware Design", 
        desc: "Tailored solutions for efficient and robust AI hardware architectures optimized for your needs.", 
        icon: Cpu 
      }
    ]
  },
  {
    category: "Hardware Design & Fabrication",
    items: [
      { 
        title: "AI Accelerators", 
        desc: "Customized hardware solutions to optimize AI model execution and performance at the edge.", 
        icon: Server 
      },
      { 
        title: "Communication Systems", 
        desc: "Design and fabrication of efficient communication systems for AI-enabled devices.", 
        icon: Wifi 
      }
    ]
  },
  {
    category: "AI Educational Services",
    items: [
      { 
        title: "AI Training & Development", 
        desc: "Comprehensive programs to educate and empower individuals in AI technologies and methodologies.", 
        icon: GraduationCap 
      },
      { 
        title: "AI Deployment", 
        desc: "Assistance in deploying AI solutions effectively within organizational frameworks.", 
        icon: Network 
      }
    ]
  }
];

export const Services = () => {
  return (
    <section id="services" className="relative py-24 bg-brand-dark overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-accent/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-brand-primary font-tech tracking-wider text-sm mb-2">WHAT WE DO</h2>
          <h3 className="text-4xl md:text-5xl font-bold font-tech text-white">Our Services</h3>
          <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
            Compumacy specializes in developing cutting-edge AI solutions, tailored hardware, and professional training programs.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-12">
          {services.map((group, groupIdx) => (
            <div key={groupIdx}>
              <motion.h4 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="text-2xl font-tech text-white mb-6 border-l-4 border-brand-primary pl-4"
              >
                {group.category}
              </motion.h4>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
                {group.items.map((service, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    className="group relative p-8 bg-white/5 border border-white/10 hover:border-brand-primary/50 transition-all duration-500 rounded-xl overflow-hidden"
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-transparent to-brand-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    
                    <div className="relative z-10 flex items-start space-x-4">
                      <div className="p-3 bg-brand-dark rounded-lg border border-brand-primary/20 group-hover:border-brand-primary/50 text-brand-primary">
                        <service.icon size={28} />
                      </div>
                      <div>
                        <h5 className="text-xl font-bold text-white mb-2 font-tech group-hover:text-brand-primary transition-colors">
                          {service.title}
                        </h5>
                        <p className="text-gray-400 text-sm leading-relaxed">
                          {service.desc}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};