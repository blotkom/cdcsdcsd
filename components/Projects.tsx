import React from 'react';
import { motion } from 'framer-motion';
import { HeartPulse, UserCheck, ArrowRight } from 'lucide-react';

export const Projects = () => {
  return (
    <section id="projects" className="py-24 bg-[#03081c] relative">
       {/* Tech Grid Background */}
       <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-brand-accent font-tech tracking-wider text-sm mb-2">IMPACT DRIVEN</h2>
          <h3 className="text-4xl md:text-5xl font-bold font-tech text-white">Featured Projects</h3>
        </motion.div>

        <div className="space-y-24">
          
          {/* Project 1: Autism */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative rounded-2xl overflow-hidden border border-white/10 group"
            >
              <div className="absolute inset-0 bg-brand-primary/20 group-hover:bg-transparent transition-colors duration-500 z-10" />
              {/* Placeholder for project image - using a stylized gradient abstract since no image provided */}
              <div className="h-80 w-full bg-gradient-to-br from-blue-900 to-slate-900 flex items-center justify-center">
                 <UserCheck size={80} className="text-brand-primary opacity-50" />
              </div>
              <div className="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-black to-transparent z-20">
                <span className="text-xs font-tech text-brand-primary bg-brand-primary/10 px-2 py-1 rounded">HEALTHCARE AI</span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h4 className="text-3xl font-tech font-bold text-white mb-4">Autism Project</h4>
              <p className="text-gray-400 mb-6 text-lg">
                Utilizing advanced machine learning algorithms to assist in the early diagnosis and behavioral analysis of autism spectrum disorders. We bridge the gap between clinical needs and technological capability.
              </p>
              <ul className="space-y-3 mb-8">
                {['Early Diagnosis Support', 'Behavioral Pattern Recognition', 'Non-invasive Monitoring'].map((item, i) => (
                  <li key={i} className="flex items-center text-sm text-gray-300">
                    <div className="w-1.5 h-1.5 bg-brand-primary rounded-full mr-3" />
                    {item}
                  </li>
                ))}
              </ul>
              <button className="flex items-center gap-2 text-brand-primary hover:text-white transition-colors font-tech text-sm uppercase tracking-wider">
                Read Case Study <ArrowRight size={16} />
              </button>
            </motion.div>
          </div>

          {/* Project 2: Psychiatry */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center lg:flex-row-reverse">
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:order-2 relative rounded-2xl overflow-hidden border border-white/10 group"
            >
               <div className="absolute inset-0 bg-brand-accent/20 group-hover:bg-transparent transition-colors duration-500 z-10" />
              <div className="h-80 w-full bg-gradient-to-bl from-purple-900 to-slate-900 flex items-center justify-center">
                 <HeartPulse size={80} className="text-brand-accent opacity-50" />
              </div>
               <div className="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-black to-transparent z-20">
                <span className="text-xs font-tech text-brand-accent bg-brand-accent/10 px-2 py-1 rounded">MENTAL HEALTH AI</span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:order-1"
            >
              <h4 className="text-3xl font-tech font-bold text-white mb-4">AI for Psychiatry</h4>
              <p className="text-gray-400 mb-6 text-lg">
                Revolutionizing mental health care by providing psychiatrists with data-driven insights. Our models analyze subtle patterns to predict and manage psychiatric conditions effectively.
              </p>
              <ul className="space-y-3 mb-8">
                {['Predictive Analytics', 'Patient Data Security', 'Clinical Decision Support'].map((item, i) => (
                  <li key={i} className="flex items-center text-sm text-gray-300">
                    <div className="w-1.5 h-1.5 bg-brand-accent rounded-full mr-3" />
                    {item}
                  </li>
                ))}
              </ul>
              <button className="flex items-center gap-2 text-brand-accent hover:text-white transition-colors font-tech text-sm uppercase tracking-wider">
                Read Case Study <ArrowRight size={16} />
              </button>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};
