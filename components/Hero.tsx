import React, { Suspense, useState, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { MorphingField } from './Scene';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDown, Zap, Brain, Cpu, GraduationCap } from 'lucide-react';

const concepts = [
  {
    id: 0,
    title: "AI Consultancy",
    subtitle: "Strategy & Implementation",
    desc: "Expert guidance on AI strategies for healthcare, finance, and enterprise. We develop custom models tailored to your unique needs.",
    color: "text-cyan-400",
    bg: "bg-cyan-500/10",
    border: "border-cyan-500/20",
    icon: Brain
  },
  {
    id: 1,
    title: "Hardware Design",
    subtitle: "Accelerators & Systems",
    desc: "Tailored solutions for efficient AI hardware architectures. We fabricate AI accelerators and communication systems to optimize performance.",
    color: "text-violet-400",
    bg: "bg-violet-500/10",
    border: "border-violet-500/20",
    icon: Cpu
  },
  {
    id: 2,
    title: "Educational Services",
    subtitle: "Training & Deployment",
    desc: "Comprehensive programs and workshops designed to equip professionals and students with the skills needed for success in the digital age.",
    color: "text-emerald-400",
    bg: "bg-emerald-500/10",
    border: "border-emerald-500/20",
    icon: GraduationCap
  }
];

export const Hero = () => {
  const [activeConcept, setActiveConcept] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveConcept((prev) => (prev + 1) % concepts.length);
    }, 7000); // 7 Seconds reading time
    return () => clearInterval(interval);
  }, []);

  const current = concepts[activeConcept];
  const Icon = current.icon;

  return (
    <div className="relative h-screen w-full bg-brand-dark overflow-hidden flex flex-col justify-center">
      {/* 3D Scene Layer */}
      <div className="absolute inset-0 z-0">
        <Canvas camera={{ position: [0, 0, 14], fov: 45 }}>
          <ambientLight intensity={0.5} />
          <Suspense fallback={null}>
            <MorphingField shapeIndex={activeConcept} />
          </Suspense>
        </Canvas>
      </div>
      
      {/* Heavy Vignette for Text Readability */}
      <div className="absolute inset-0 z-0 bg-gradient-to-t from-brand-dark via-brand-dark/20 to-brand-dark/80 pointer-events-none" />
      <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,#020617_90%)] pointer-events-none" />

      {/* Content Layer */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 pointer-events-none flex flex-col justify-center h-full pt-16 md:pt-0">
        <div className="max-w-4xl mx-auto text-center md:text-left">
          
          {/* Dynamic Badge */}
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.3 }}
              className={`inline-flex items-center gap-2 px-3 py-1.5 md:px-4 md:py-2 rounded-full border ${current.border} ${current.bg} backdrop-blur-md mb-6 md:mb-8 mx-auto md:mx-0`}
            >
              <Icon size={14} className={current.color} />
              <span className={`text-[10px] md:text-xs font-tech tracking-[0.2em] uppercase font-bold text-white`}>
                {current.subtitle}
              </span>
            </motion.div>
          </AnimatePresence>

          {/* Dynamic Headline */}
          <div className="min-h-[160px] md:min-h-[200px] mb-4 md:mb-6 flex items-center justify-center md:justify-start">
            <AnimatePresence mode="wait">
              <motion.h1
                key={current.id}
                initial={{ opacity: 0, scale: 0.95, filter: "blur(10px)" }}
                animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                exit={{ opacity: 0, scale: 1.05, filter: "blur(10px)" }}
                transition={{ duration: 0.8, ease: "circOut" }}
                className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold font-tech text-white leading-[1.1] md:leading-none"
              >
                {current.title}
              </motion.h1>
            </AnimatePresence>
          </div>

          {/* Dynamic Description */}
          <div className="min-h-[100px] md:min-h-[80px] mb-8 md:mb-10">
            <AnimatePresence mode="wait">
              <motion.p
                key={current.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.5 }}
                className="text-base sm:text-lg md:text-xl text-gray-300 max-w-2xl mx-auto md:mx-0 font-light leading-relaxed drop-shadow-md"
              >
                {current.desc}
              </motion.p>
            </AnimatePresence>
          </div>

          {/* Buttons & Navigation */}
          <div className="flex flex-col items-center md:flex-row gap-6 pointer-events-auto">
            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                <a
                href="#services"
                className="group relative px-6 py-3 md:px-8 md:py-4 bg-white text-brand-dark font-tech font-bold overflow-hidden rounded-sm transition-all hover:scale-105 text-center"
                >
                <div className="absolute inset-0 w-full h-full bg-brand-primary transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300" />
                <span className="relative group-hover:text-white flex items-center justify-center gap-2">
                    Explore Solutions <Zap size={18} />
                </span>
                </a>
                
                <a 
                    href="#contact"
                    className="px-6 py-3 md:px-8 md:py-4 border border-white/20 hover:border-brand-primary text-white font-tech rounded-sm backdrop-blur-sm transition-all hover:bg-brand-primary/10 text-center"
                >
                    Get in Touch
                </a>
            </div>
            
            {/* Progress Indicators */}
            <div className="flex items-center gap-3 mt-4 md:mt-0">
              {concepts.map((c, idx) => (
                <button
                  key={c.id}
                  onClick={() => setActiveConcept(idx)}
                  className={`h-1.5 rounded-full transition-all duration-500 ${activeConcept === idx ? `w-8 ${c.color.replace('text', 'bg')}` : 'w-2 bg-gray-700 hover:bg-gray-500'}`}
                  aria-label={`View ${c.title}`}
                />
              ))}
            </div>
          </div>

        </div>
      </div>
      
      <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-20 pointer-events-none"
        >
          <ArrowDown className="text-white/50 animate-bounce w-6 h-6" />
      </motion.div>
    </div>
  );
};