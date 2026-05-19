import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { skills } from '../data/resumeData';

const Skills = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <section id="skills" className="py-24 relative bg-dark-surface2/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16">
          <div className="text-sm font-bold tracking-widest text-primary uppercase mb-2">What I Know</div>
          <h2 className="font-display text-4xl lg:text-5xl font-bold">
            My <span className="text-gradient">Skills</span>
          </h2>
          <p className="mt-4 text-gray-400 max-w-2xl text-lg">
            Technologies and tools I use to build robust, scalable, and beautifully designed applications.
          </p>
        </div>

        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {skills.categories.map((category, idx) => (
            <motion.div key={idx} variants={itemVariants} className="glass-card rounded-2xl p-6 hover:-translate-y-2 transition-transform duration-300">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-6 border border-primary/20">
                {category.icon}
              </div>
              
              <h3 className="font-display font-bold text-lg mb-6 text-white">{category.title}</h3>
              
              <div className="space-y-5">
                {category.items.map((skill, i) => (
                  <div key={i}>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm font-medium text-gray-300">{skill.name}</span>
                      <span className="text-xs text-primary font-medium">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-dark-bg rounded-full h-1.5 overflow-hidden border border-white/5">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={inView ? { width: `${skill.level}%` } : { width: 0 }}
                        transition={{ duration: 1, delay: 0.3 + (i * 0.1) }}
                        className="h-1.5 rounded-full bg-gradient-to-r from-primary to-secondary relative"
                      >
                        <div className="absolute top-0 right-0 bottom-0 w-2 bg-white/30 blur-[1px]"></div>
                      </motion.div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
