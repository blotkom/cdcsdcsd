import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Lightbulb, Users } from 'lucide-react';

export const About = () => {
  const stats = [
    { label: "Founded", value: "2020" },
    { label: "Businesses Empowered", value: "100+" },
    { label: "Learners Trained", value: "1000+" }
  ];

  const features = [
    {
      icon: ShieldCheck,
      title: "Commitment to Excellence",
      desc: "We prioritize excellence in everything we do, striving for innovation and ensuring utmost satisfaction for our customers."
    },
    {
      icon: Lightbulb,
      title: "Ethical Innovation",
      desc: "Creating value through collaboration, transparency, and upholding ethical practices in AI development."
    },
    {
      icon: Users,
      title: "Dedicated Partnership",
      desc: "Choosing Compumacy means partnering with a team committed to your success, not just a service provider."
    }
  ];

  return (
    <section id="expertise" className="py-24 bg-brand-dark relative overflow-hidden">
      {/* Abstract Shape */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-white/5 rounded-full animate-[spin_20s_linear_infinite]" />
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-white/5 rounded-full animate-[spin_15s_linear_infinite_reverse]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Intro */}
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-tech font-bold text-white mb-8"
          >
            Why Choose <span className="text-brand-primary">Compumacy?</span>
          </motion.h2>
          <motion.p 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ delay: 0.1 }}
            className="text-xl text-gray-400 max-w-3xl mx-auto font-light"
          >
            Compumacy is at the forefront of transforming the landscape of learning and technological advancement. Founded in 2020, our mission is to empower organizations by unleashing the potential of AI.
          </motion.p>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="p-8 bg-gradient-to-b from-white/10 to-transparent border border-white/10 rounded-2xl hover:bg-white/10 transition-colors"
            >
              <feature.icon className="text-brand-primary mb-6" size={40} />
              <h3 className="text-xl font-bold text-white font-tech mb-4">{feature.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Vision & Stats */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center bg-brand-primary/5 p-10 rounded-3xl border border-brand-primary/10">
          <div>
            <h3 className="text-2xl font-tech text-white mb-4">Our Vision</h3>
            <p className="text-gray-300 mb-6">
              To be the global leader in AI-driven solutions and education. We envision a world where technology and knowledge work hand in hand to create a brighter, more efficient, and accessible future for all.
            </p>
            <div className="h-1 w-20 bg-brand-primary rounded-full" />
          </div>
          
          <div className="grid grid-cols-3 gap-4">
            {stats.map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-3xl font-tech font-bold text-white mb-1">{stat.value}</div>
                <div className="text-xs text-brand-primary uppercase tracking-widest">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
