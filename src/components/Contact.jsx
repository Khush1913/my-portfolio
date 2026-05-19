import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Mail, Phone, MapPin, Send, CheckCircle } from 'lucide-react';
import { personalInfo } from '../data/resumeData';

const Contact = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [formStatus, setFormStatus] = useState('idle'); // idle, submitting, success

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormStatus('submitting');
    setTimeout(() => {
      setFormStatus('success');
      e.target.reset();
      setTimeout(() => setFormStatus('idle'), 3000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 relative bg-dark-surface2/30 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center mb-16">
            <div className="text-sm font-bold tracking-widest text-primary uppercase mb-2">Let's Connect</div>
            <h2 className="font-display text-4xl lg:text-5xl font-bold">
              Get In <span className="text-gradient">Touch</span>
            </h2>
            <p className="mt-4 text-gray-400 max-w-2xl mx-auto text-lg">
              Have an opportunity, a project idea, or just want to say hi? My inbox is always open.
            </p>
          </div>

          <div className="grid lg:grid-cols-5 gap-12 max-w-5xl mx-auto">
            
            {/* Contact Info */}
            <div className="lg:col-span-2 space-y-6">
              <div className="glass-card p-6 rounded-2xl flex items-start gap-4 group hover:border-primary/50 transition-colors">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform shrink-0">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-1">Email</h4>
                  <a href={`mailto:${personalInfo.email}`} className="text-white hover:text-primary transition-colors text-sm break-all">
                    {personalInfo.email}
                  </a>
                </div>
              </div>
              
              <div className="glass-card p-6 rounded-2xl flex items-start gap-4 group hover:border-secondary/50 transition-colors">
                <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center text-secondary group-hover:scale-110 transition-transform shrink-0">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-1">Phone</h4>
                  <a href={`tel:${personalInfo.phone.replace(/\\s/g, '')}`} className="text-white hover:text-secondary transition-colors text-sm">
                    {personalInfo.phone}
                  </a>
                </div>
              </div>
              
              <div className="glass-card p-6 rounded-2xl flex items-start gap-4 group hover:border-accent/50 transition-colors">
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center text-accent group-hover:scale-110 transition-transform shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-1">Location</h4>
                  <span className="text-white text-sm">{personalInfo.location}</span>
                </div>
              </div>
              
              <div className="pt-4 border-t border-white/5">
                <div className="text-sm text-gray-400 mb-3 font-medium">Currently Available For:</div>
                <div className="flex flex-wrap gap-2">
                  <span className="bg-dark-surface border border-white/10 text-xs px-3 py-1.5 rounded-full text-gray-300">💼 Internships</span>
                  <span className="bg-dark-surface border border-white/10 text-xs px-3 py-1.5 rounded-full text-gray-300">🚀 Full-time Roles</span>
                  <span className="bg-dark-surface border border-white/10 text-xs px-3 py-1.5 rounded-full text-gray-300">🤝 Freelance</span>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-3">
              <form onSubmit={handleSubmit} className="glass-card p-8 rounded-2xl relative overflow-hidden">
                {formStatus === 'success' && (
                  <div className="absolute inset-0 bg-dark-surface/95 backdrop-blur-sm z-10 flex flex-col items-center justify-center text-center p-6">
                    <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="text-green-400 mb-4">
                      <CheckCircle className="w-16 h-16" />
                    </motion.div>
                    <h3 className="font-display text-2xl font-bold text-white mb-2">Message Sent!</h3>
                    <p className="text-gray-400">Thanks for reaching out. I'll get back to you as soon as possible.</p>
                  </div>
                )}
                
                <div className="grid md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Your Name</label>
                    <input required type="text" placeholder="John Doe" className="w-full bg-dark-bg/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Email Address</label>
                    <input required type="email" placeholder="john@example.com" className="w-full bg-dark-bg/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors" />
                  </div>
                </div>
                
                <div className="mb-6">
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Subject</label>
                  <input required type="text" placeholder="Internship Opportunity" className="w-full bg-dark-bg/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors" />
                </div>
                
                <div className="mb-8">
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Message</label>
                  <textarea required rows="4" placeholder="Tell me about your project or opportunity..." className="w-full bg-dark-bg/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors resize-none"></textarea>
                </div>
                
                <button 
                  type="submit" 
                  disabled={formStatus === 'submitting'}
                  className="w-full bg-primary hover:bg-primary-light text-white font-medium py-4 rounded-xl transition-colors flex items-center justify-center space-x-2 disabled:opacity-70 disabled:cursor-not-allowed glow-effect"
                >
                  {formStatus === 'submitting' ? (
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            </div>
            
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
