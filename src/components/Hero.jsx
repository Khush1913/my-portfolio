import React from 'react';
import { motion } from 'framer-motion';
import { Typewriter } from 'react-simple-typewriter';
import { Download, Send, ArrowRight, Github, Linkedin, Mail } from 'lucide-react';
import { personalInfo } from '../data/resumeData';

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 pb-10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          {/* Left Content */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-left"
          >
            <div className="inline-flex items-center space-x-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-2 mb-6">
              <span className="w-2 h-2 rounded-full bg-secondary animate-pulse"></span>
              <span className="text-sm font-medium text-primary">Available for Internships & Full-time Roles</span>
            </div>
            
            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight mb-4">
              Hi, I'm <span className="text-gradient">Khush Pal</span><br />
              <span className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-300 block mt-2 h-[60px]">
                <Typewriter
                  words={['Software Developer', 'React Enthusiast', 'AI Explorer', 'Problem Solver']}
                  loop={true}
                  cursor
                  cursorStyle='|'
                  typeSpeed={70}
                  deleteSpeed={50}
                  delaySpeed={1500}
                />
              </span>
            </h1>
            
            <p className="text-lg text-gray-400 mb-8 max-w-xl leading-relaxed">
              {personalInfo.tagline}
            </p>
            
            <div className="flex flex-wrap gap-4 mb-10">
              <a href="#projects" className="glow-effect">
                <button className="bg-primary hover:bg-primary-light text-white px-6 py-3 rounded-xl font-medium transition-colors flex items-center space-x-2">
                  <span>View Projects</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </a>
              <a href="#contact">
                <button className="glass-card hover:bg-dark-surface px-6 py-3 rounded-xl font-medium text-gray-300 hover:text-white transition-colors flex items-center space-x-2">
                  <Send className="w-4 h-4" />
                  <span>Get in Touch</span>
                </button>
              </a>
            </div>
            
            <div className="flex items-center space-x-6 text-gray-400">
              <a href={personalInfo.github} target="_blank" rel="noreferrer" className="hover:text-white transition-colors p-2 rounded-full hover:bg-white/5">
                <Github className="w-6 h-6" />
              </a>
              <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="hover:text-[#0a66c2] transition-colors p-2 rounded-full hover:bg-white/5">
                <Linkedin className="w-6 h-6" />
              </a>
              <a href={`mailto:${personalInfo.email}`} className="hover:text-primary transition-colors p-2 rounded-full hover:bg-white/5">
                <Mail className="w-6 h-6" />
              </a>
              
              <div className="h-6 w-px bg-dark-border mx-2"></div>
              
              <a href="#" className="flex items-center space-x-2 text-sm font-medium hover:text-primary transition-colors group">
                <Download className="w-4 h-4 group-hover:-translate-y-1 transition-transform" />
                <span>Resume</span>
              </a>
            </div>
          </motion.div>
          
          {/* Right Visuals */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative hidden lg:flex justify-center items-center"
          >
            <div className="relative w-[400px] h-[400px]">
              {/* Outer decorative rings */}
              <div className="absolute inset-0 border-2 border-dashed border-primary/20 rounded-full animate-[spin_60s_linear_infinite]"></div>
              <div className="absolute inset-4 border border-secondary/20 rounded-full animate-[spin_40s_linear_infinite_reverse]"></div>
              
              {/* Central avatar/badge area */}
              <div className="absolute inset-10 rounded-full glass-card flex items-center justify-center border-t border-l border-primary/30 overflow-hidden shadow-[0_0_50px_rgba(108,99,255,0.2)]">
                <span className="font-display font-bold text-7xl text-gradient">KPS</span>
              </div>
              
              {/* Floating tech icons */}
              <motion.div 
                animate={{ y: [-10, 10, -10] }} 
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-10 right-10 glass-card p-4 rounded-2xl shadow-lg shadow-secondary/10"
              >
                <div className="text-3xl">⚛️</div>
              </motion.div>
              
              <motion.div 
                animate={{ y: [10, -10, 10] }} 
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-20 -left-6 glass-card p-4 rounded-2xl shadow-lg shadow-primary/10"
              >
                <div className="text-3xl">🐍</div>
              </motion.div>
              
              <motion.div 
                animate={{ y: [-5, 15, -5] }} 
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-2 right-20 glass-card p-4 rounded-2xl shadow-lg shadow-accent/10"
              >
                <div className="text-3xl">🤖</div>
              </motion.div>
            </div>
          </motion.div>
        </div>
        
        {/* Stats Row */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-20 pt-8 border-t border-dark-border/50"
        >
          {personalInfo.stats.map((stat, i) => (
            <div key={i} className="text-center md:text-left">
              <div className="font-display text-3xl font-bold text-gray-100">{stat.value}</div>
              <div className="text-sm text-gray-400 font-medium uppercase tracking-wider mt-1">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
