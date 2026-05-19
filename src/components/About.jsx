import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { personalInfo } from '../data/resumeData';

const About = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-sm font-bold tracking-widest text-primary uppercase mb-2">Who I Am</div>
          <h2 className="font-display text-4xl lg:text-5xl font-bold mb-10">
            About <span className="text-gradient">Me</span>
          </h2>
          
          <div className="grid lg:grid-cols-5 gap-12 items-center">
            <div className="lg:col-span-3 space-y-6">
              {personalInfo.about.map((para, i) => (
                <p key={i} className="text-gray-300 leading-relaxed text-lg" >
                  {para}
                </p>
              ))}
              
              <div className="flex flex-wrap gap-3 pt-4">
                {['Problem Solver', 'Team Player', 'Mobile-First', 'AI Enthusiast', 'UI/UX Focused'].map((tag, i) => (
                  <span key={i} className="bg-primary/10 border border-primary/20 text-secondary px-4 py-1.5 rounded-full text-sm font-medium">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            
            <div className="lg:col-span-2">
              <div className="glass-card rounded-2xl p-8 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-110"></div>
                
                <h3 className="font-display text-xl font-bold mb-6 text-white relative z-10">Quick Details</h3>
                
                <div className="space-y-4 relative z-10">
                  <div className="flex justify-between items-center pb-3 border-b border-white/5">
                    <span className="text-gray-400 text-sm uppercase tracking-wider">Role</span>
                    <span className="font-medium text-gray-100">{personalInfo.role}</span>
                  </div>
                  <div className="flex justify-between items-center pb-3 border-b border-white/5">
                    <span className="text-gray-400 text-sm uppercase tracking-wider">Education</span>
                    <span className="font-medium text-gray-100">B.Tech CSE (2026)</span>
                  </div>
                  <div className="flex justify-between items-center pb-3 border-b border-white/5">
                    <span className="text-gray-400 text-sm uppercase tracking-wider">Location</span>
                    <span className="font-medium text-gray-100">Rajasthan, India</span>
                  </div>
                  <div className="flex justify-between items-center pt-1">
                    <span className="text-gray-400 text-sm uppercase tracking-wider">Email</span>
                    <a href={`mailto:${personalInfo.email}`} className="font-medium text-secondary hover:underline truncate ml-4">
                      {personalInfo.email}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
