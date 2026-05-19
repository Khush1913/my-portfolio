import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { education, certifications, achievements } from '../data/resumeData';

const Education = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="education" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <div className="grid lg:grid-cols-2 gap-16">
            
            {/* Education & Certs */}
            <div>
              <div className="text-sm font-bold tracking-widest text-primary uppercase mb-2">My Journey</div>
              <h2 className="font-display text-4xl font-bold mb-10">
                Education & <span className="text-gradient">Certs</span>
              </h2>
              
              <div className="space-y-6 mb-12">
                {education.map((edu, idx) => (
                  <div key={idx} className="glass-card rounded-2xl p-6 relative overflow-hidden group hover:border-primary/50">
                    <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-primary to-secondary"></div>
                    <div className="flex items-start gap-4">
                      <div className="mt-1 bg-dark-bg p-2 rounded-lg border border-white/5">{edu.icon}</div>
                      <div>
                        <h3 className="font-display font-bold text-lg text-white">{edu.degree}</h3>
                        <div className="text-secondary text-sm font-medium my-1">{edu.school}</div>
                        <p className="text-gray-400 text-sm mt-2">{edu.description}</p>
                        <div className="flex justify-between items-center mt-4 pt-4 border-t border-white/5">
                          <span className="text-xs text-gray-500 font-medium">{edu.period}</span>
                          <span className="text-xs bg-primary/10 text-primary border border-primary/20 px-2 py-1 rounded-full font-medium">{edu.score}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              <h3 className="font-display text-2xl font-bold mb-6 text-white">Certifications</h3>
              <div className="grid sm:grid-cols-2 gap-4">
                {certifications.map((cert, idx) => (
                  <div key={idx} className="glass-card rounded-xl p-4 flex items-center gap-4 hover:-translate-y-1 transition-transform">
                    <div className="w-10 h-10 rounded-lg bg-dark-bg flex items-center justify-center border border-white/5 shrink-0">
                      {cert.icon}
                    </div>
                    <div>
                      <div className="text-sm font-bold text-white leading-tight">{cert.name}</div>
                      <div className="text-xs text-gray-400 mt-1">{cert.issuer} • {cert.date}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Achievements */}
            <div>
              <div className="text-sm font-bold tracking-widest text-secondary uppercase mb-2">Recognition</div>
              <h2 className="font-display text-4xl font-bold mb-10">
                Key <span className="bg-clip-text text-transparent bg-gradient-to-r from-secondary to-accent">Achievements</span>
              </h2>
              
              <div className="grid gap-4">
                {achievements.map((ach, idx) => (
                  <motion.div 
                    key={idx}
                    whileHover={{ scale: 1.02 }}
                    className="glass-card rounded-2xl p-6 flex gap-5 items-start"
                  >
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-dark-surface to-dark-bg border border-white/10 flex items-center justify-center shrink-0 shadow-inner">
                      {ach.icon}
                    </div>
                    <div>
                      <h4 className="font-display font-bold text-lg text-white mb-1">{ach.title}</h4>
                      <p className="text-gray-400 text-sm leading-relaxed">{ach.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
              
              {/* Animated Stats Box */}
              <div className="mt-8 glass-card rounded-2xl p-8 bg-gradient-to-br from-primary/10 to-transparent border-primary/20 relative overflow-hidden">
                <div className="absolute -right-10 -top-10 w-40 h-40 bg-primary/20 rounded-full blur-[40px]"></div>
                <div className="relative z-10 flex items-center justify-between">
                  <div>
                    <div className="font-display text-5xl font-black text-white mb-2">10+</div>
                    <div className="text-gray-300 font-medium">Projects & Apps Built</div>
                  </div>
                  <div className="text-6xl opacity-20">🚀</div>
                </div>
              </div>
            </div>
            
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Education;
