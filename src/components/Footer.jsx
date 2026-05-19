import React from 'react';
import { Github, Linkedin, Mail, Heart } from 'lucide-react';
import { personalInfo } from '../data/resumeData';

const Footer = () => {
  return (
    <footer className="bg-dark-bg border-t border-white/5 pt-16 pb-8 relative overflow-hidden">
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[80%] h-[200px] bg-primary/5 blur-[100px] pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-center mb-12">
          <div className="text-center md:text-left mb-6 md:mb-0">
            <a href="#" className="font-display font-bold text-3xl tracking-tighter text-gradient mb-2 block">
              KPS.
            </a>
            <p className="text-gray-400 text-sm max-w-sm">
              Building scalable web applications and AI-powered solutions with modern technologies.
            </p>
          </div>
          
          <div className="flex space-x-4">
            <a href={personalInfo.github} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-dark-surface border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:border-white/30 hover:-translate-y-1 transition-all">
              <Github className="w-5 h-5" />
            </a>
            <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-dark-surface border border-white/10 flex items-center justify-center text-gray-400 hover:text-[#0a66c2] hover:border-[#0a66c2]/50 hover:-translate-y-1 transition-all">
              <Linkedin className="w-5 h-5" />
            </a>
            <a href={`mailto:${personalInfo.email}`} className="w-10 h-10 rounded-full bg-dark-surface border border-white/10 flex items-center justify-center text-gray-400 hover:text-primary hover:border-primary/50 hover:-translate-y-1 transition-all">
              <Mail className="w-5 h-5" />
            </a>
          </div>
        </div>
        
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-500 text-sm mb-4 md:mb-0">
            © {new Date().getFullYear()} {personalInfo.name}. All rights reserved.
          </p>
          <p className="text-gray-500 text-sm flex items-center">
            Made with <Heart className="w-4 h-4 text-accent mx-1" fill="currentColor" /> and lots of ☕
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
