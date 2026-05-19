import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { experience } from '../data/resumeData';

const Experience = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="experience" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-sm font-bold tracking-widest text-primary uppercase mb-2">Where I've Worked</div>
          <h2 className="font-display text-4xl lg:text-5xl font-bold mb-16">
            Work <span className="text-gradient">Experience</span>
          </h2>

          <div className="relative pl-8 md:pl-0">
            {/* Vertical timeline line */}
            <div className="hidden md:block absolute left-[50%] top-0 bottom-0 w-px bg-gradient-to-b from-primary via-secondary to-transparent -translate-x-1/2"></div>
            <div className="md:hidden absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-secondary to-transparent"></div>

            <div className="space-y-12">
              {experience.map((exp, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.5, delay: idx * 0.2 }}
                  className={`relative flex flex-col md:flex-row ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
                >
                  {/* Center Dot */}
                  <div className="absolute left-[-33px] md:left-[50%] md:-translate-x-1/2 w-4 h-4 rounded-full bg-dark-bg border-2 border-primary shadow-[0_0_15px_rgba(108,99,255,0.6)] z-10 mt-1.5 md:mt-0 md:top-6"></div>
                  
                  {/* Content Container */}
                  <div className={`w-full md:w-[45%] ${idx % 2 === 0 ? 'md:pl-10' : 'md:pr-10'}`}>
                    <div className="glass-card rounded-2xl p-6 hover:-translate-y-1 transition-transform duration-300">
                      <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                        <div>
                          <h3 className="font-display font-bold text-xl text-white">{exp.role}</h3>
                          <div className="text-secondary font-medium mt-1">{exp.company} — {exp.location}</div>
                        </div>
                        <div className="bg-dark-surface2 border border-white/10 px-3 py-1 rounded-full text-xs text-gray-400 whitespace-nowrap">
                          {exp.period}
                        </div>
                      </div>
                      
                      <ul className="space-y-2 mt-4">
                        {exp.description.map((item, i) => (
                          <li key={i} className="flex text-gray-300 text-sm leading-relaxed">
                            <span className="text-primary mr-2 mt-1">▸</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
