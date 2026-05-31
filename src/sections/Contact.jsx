import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Send, Copy, Check, MapPin } from 'lucide-react';
import { Github, Linkedin } from '../components/BrandIcons';
import TiltCard from '../components/TiltCard';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [copied, setCopied] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success' | 'error' | null

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('kunwarbhosle07@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    
    setIsSending(true);
    // Simulate API request transmitting message
    setTimeout(() => {
      setIsSending(false);
      setSubmitStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setSubmitStatus(null), 5000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-transparent">
      {/* Decorative Orbs */}
      <div className="absolute right-1/4 bottom-10 w-80 h-80 rounded-full bg-cyan-glow/5 blur-[90px] pointer-events-none" />
      <div className="absolute left-1/4 top-10 w-96 h-96 rounded-full bg-purple-glow/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-16">
          <span className="font-mono text-xs text-cyan-glow tracking-widest uppercase mb-2">
            // 05. Bridge
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
            Get In <span className="bg-gradient-to-r from-cyan-glow to-purple-glow bg-clip-text text-transparent">Touch</span>
          </h2>
          <div className="w-16 h-[2px] bg-cyan-glow mt-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Social details cards */}
          <div className="lg:col-span-5 space-y-6 flex flex-col justify-between">
            <div>
              <h3 className="font-display font-bold text-xl text-white mb-3">
                Let's collaborate on something awesome
              </h3>
              <p className="text-gray-400 text-xs leading-relaxed font-sans mb-8">
                I am actively seeking internship opportunities, freelance front-end projects, or simple development discussions. 
                Feel free to drop a message or reach out through social profiles.
              </p>

              {/* Direct Info list */}
              <div className="space-y-4 font-mono text-xs">
                
                {/* Email card */}
                <div className="glass p-4 rounded-xl border-white/5 flex items-center justify-between group">
                  <div className="flex items-center space-x-3">
                    <div className="p-2.5 rounded-lg bg-cyan-glow/10 text-cyan-glow">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-gray-500 text-[9px] uppercase">Direct Email</span>
                      <span className="text-white text-[11px] font-sans">kunwarbhosle07@gmail.com</span>
                    </div>
                  </div>
                  <button
                    onClick={handleCopyEmail}
                    className="p-2 rounded bg-white/5 hover:bg-cyan-glow/10 text-gray-400 hover:text-cyan-glow transition-colors"
                    title="Copy Email Address"
                  >
                    {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>

                {/* Location card */}
                <div className="glass p-4 rounded-xl border-white/5 flex items-center space-x-3">
                  <div className="p-2.5 rounded-lg bg-purple-glow/10 text-purple-glow">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-gray-500 text-[9px] uppercase">Location</span>
                    <span className="text-white text-[11px] font-sans">Navi Mumbai, Maharashtra, India</span>
                  </div>
                </div>

              </div>
            </div>

            {/* Social Connect buttons */}
            <div>
              <span className="font-mono text-[9px] text-gray-500 uppercase tracking-widest block mb-4">
                // Connect with me
              </span>
              <div className="grid grid-cols-2 gap-4">
                
                {/* LinkedIn Link */}
                <a
                  href="https://www.linkedin.com/in/kunwar-bhosle-52310737b/"
                  target="_blank"
                  rel="noreferrer"
                  className="glass p-4 rounded-2xl border-white/5 flex items-center justify-center flex-col hover:border-cyan-glow/30 hover:shadow-[0_0_20px_rgba(0,243,255,0.1)] group transition-all"
                >
                  <Linkedin className="w-6 h-6 text-gray-400 group-hover:text-cyan-glow transition-colors mb-2" />
                  <span className="text-xs font-bold text-white group-hover:text-cyan-glow transition-colors">LinkedIn</span>
                  <span className="text-[8px] font-mono text-gray-500 mt-1">/kunwar-bhosle</span>
                </a>

                {/* GitHub Link */}
                <a
                  href="https://github.com/kunwarbhosle07"
                  target="_blank"
                  rel="noreferrer"
                  className="glass p-4 rounded-2xl border-white/5 flex items-center justify-center flex-col hover:border-purple-glow/30 hover:shadow-[0_0_20px_rgba(189,0,255,0.1)] group transition-all"
                >
                  <Github className="w-6 h-6 text-gray-400 group-hover:text-purple-glow transition-colors mb-2" />
                  <span className="text-xs font-bold text-white group-hover:text-purple-glow transition-colors">GitHub</span>
                  <span className="text-[8px] font-mono text-gray-500 mt-1">/kunwarbhosle07</span>
                </a>

              </div>
            </div>
          </div>

          {/* Right Column: Contact form box */}
          <div className="lg:col-span-7">
            <div className="glass p-6 sm:p-8 rounded-2xl border-white/5 bg-[#0a071830] backdrop-blur-xl">
              <span className="font-mono text-[9px] text-cyan-glow uppercase tracking-widest block mb-6">
                // System Messaging Console
              </span>

              <form onSubmit={handleSubmit} className="space-y-5">
                
                {/* Name & Email inputs grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="flex flex-col space-y-1.5">
                    <label className="font-mono text-[10px] text-gray-400 uppercase">Your Name *</label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="e.g. Bruce Wayne"
                      className="w-full px-4 py-3 bg-white/3 border border-white/5 focus:border-cyan-glow rounded-xl font-sans text-xs text-white focus:outline-none focus:bg-white/5 transition-all"
                    />
                  </div>

                  <div className="flex flex-col space-y-1.5">
                    <label className="font-mono text-[10px] text-gray-400 uppercase">Your Email *</label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="e.g. bruce@waynecorp.com"
                      className="w-full px-4 py-3 bg-white/3 border border-white/5 focus:border-cyan-glow rounded-xl font-sans text-xs text-white focus:outline-none focus:bg-white/5 transition-all"
                    />
                  </div>
                </div>

                {/* Subject input */}
                <div className="flex flex-col space-y-1.5">
                  <label className="font-mono text-[10px] text-gray-400 uppercase">Subject</label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    placeholder="e.g. Internship opportunity"
                    className="w-full px-4 py-3 bg-white/3 border border-white/5 focus:border-cyan-glow rounded-xl font-sans text-xs text-white focus:outline-none focus:bg-white/5 transition-all"
                  />
                </div>

                {/* Message input */}
                <div className="flex flex-col space-y-1.5">
                  <label className="font-mono text-[10px] text-gray-400 uppercase">Message *</label>
                  <textarea
                    name="message"
                    required
                    rows="5"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Type your message details here..."
                    className="w-full px-4 py-3 bg-white/3 border border-white/5 focus:border-cyan-glow rounded-xl font-sans text-xs text-white focus:outline-none focus:bg-white/5 transition-all resize-none"
                  />
                </div>

                {/* Submit action button */}
                <button
                  type="submit"
                  disabled={isSending}
                  className="neon-glow-btn w-full py-4 rounded-xl bg-gradient-to-r from-cyan-glow via-purple-glow to-pink-glow text-white font-bold text-xs uppercase tracking-widest flex items-center justify-center space-x-2 shadow-[0_0_20px_rgba(0,243,255,0.15)] hover:shadow-[0_0_30px_rgba(0,243,255,0.35)] disabled:opacity-50 transition-all cursor-pointer"
                >
                  {isSending ? (
                    <span className="inline-block animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" />
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5" />
                      <span>Transmit Message</span>
                    </>
                  )}
                </button>

                {/* Status indicator logs */}
                <AnimatePresence>
                  {submitStatus === 'success' && (
                    <motion.div
                      className="mt-4 p-3 rounded-lg border border-cyan-glow/20 bg-cyan-glow/5 text-cyan-glow font-mono text-[10px] text-center"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                    >
                      &gt; MESSAGE TRANSMITTED SUCCESSFULLY. WE WILL LINK UP SOON.
                    </motion.div>
                  )}
                </AnimatePresence>

              </form>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
