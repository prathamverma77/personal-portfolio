'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiMapPin, FiCheckCircle } from 'react-icons/fi';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
    website: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [cooldown, setCooldown] = useState(0);

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = setTimeout(() => {
      setCooldown((prev) => {
        if (prev <= 1) {
          setSubmitted(false);
          setFormData({ name: '', email: '', message: '', website: '' });
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearTimeout(timer);
  }, [cooldown]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading || cooldown > 0) return;

    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedMessage = formData.message.trim();

    if (trimmedName.length < 2) {
      setError('Please enter your name (at least 2 characters).');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    if (!trimmedMessage) {
      setError('Please enter a message.');
      return;
    }

    if (trimmedMessage.length > 500) {
      setError(`Message cannot exceed 500 characters (currently ${trimmedMessage.length} characters)`);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          message: trimmedMessage,
          website: formData.website,
        }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setSubmitted(true);
        setCooldown(3); // 3 seconds timer
      } else {
        setError(data.message || 'Failed to send message. Please try again.');
      }
    } catch (err) {
      console.error('Contact submit error:', err);
      setError('An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="scroll-mt-16 w-full py-16 md:py-24 bg-[var(--section-alt)] text-[var(--foreground)] border-t border-[var(--border)] overflow-hidden">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <motion.div 
          className="flex flex-col items-center md:items-start text-center md:text-left mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5 }}
        >
          <span className="text-sm font-semibold tracking-wider uppercase text-[var(--muted-foreground)] mb-2">
            Let&apos;s Connect
          </span>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-[var(--foreground)]">
            Contact Me
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left Column: Contact Info */}
          <motion.div 
            className="flex flex-col space-y-6 text-center lg:text-left"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-base md:text-lg text-[var(--body-text)] leading-relaxed">
              I&apos;m currently open to Software Engineer, Full-Stack Developer, and Backend Developer opportunities. If you&apos;re hiring, working on an interesting engineering problem, or interested in collaborating, feel free to get in touch.
            </p>

            <div className="space-y-4 pt-2">
              <motion.div 
                whileHover={{ x: 6, transition: { duration: 0.2 } }}
                className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-4 p-4 rounded-[var(--radius)] bg-[var(--card)] border border-[var(--border)] text-center sm:text-left shadow-2xs hover:border-[var(--ring)] transition-colors cursor-default"
              >
                <div className="p-2.5 rounded-[var(--radius)] bg-[var(--secondary)] border border-[var(--border)]/60 text-[var(--foreground)] text-lg">
                  <FiMail />
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-[var(--muted-foreground)] uppercase">Email</h4>
                  <a href="mailto:prathamverma1980@gmail.com" className="text-sm font-medium text-[var(--foreground)] hover:underline">
                    prathamverma1980@gmail.com
                  </a>
                </div>
              </motion.div>

              <motion.div 
                whileHover={{ x: 6, transition: { duration: 0.2 } }}
                className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-4 p-4 rounded-[var(--radius)] bg-[var(--card)] border border-[var(--border)] text-center sm:text-left shadow-2xs hover:border-[var(--ring)] transition-colors cursor-default"
              >
                <div className="p-2.5 rounded-[var(--radius)] bg-[var(--secondary)] border border-[var(--border)]/60 text-[var(--foreground)] text-lg">
                  <FiMapPin />
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-[var(--muted-foreground)] uppercase">Location</h4>
                  <p className="text-sm font-medium text-[var(--foreground)]">
                    New Delhi, India
                  </p>
                </div>
              </motion.div>
            </div>

            {/* Social Links */}
            <div className="pt-2">
              <h4 className="text-xs font-semibold text-[var(--muted-foreground)] uppercase mb-3 text-center lg:text-left">Follow &amp; Connect</h4>
              <div className="flex flex-wrap justify-center lg:justify-start gap-3">
                <motion.a
                  href="https://github.com/prathamverma77"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -3, scale: 1.05 }}
                  whileTap={{ scale: 0.96 }}
                  className="px-4 py-2 text-xs font-semibold rounded-[var(--radius)] bg-[var(--card)] text-[var(--foreground)] border border-[var(--border)] hover:bg-[var(--accent)] hover:border-[var(--ring)] transition-colors shadow-2xs cursor-pointer"
                >
                  GitHub
                </motion.a>
                <motion.a
                  href="https://www.linkedin.com/in/prathamverma77/"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -3, scale: 1.05 }}
                  whileTap={{ scale: 0.96 }}
                  className="px-4 py-2 text-xs font-semibold rounded-[var(--radius)] bg-[var(--card)] text-[var(--foreground)] border border-[var(--border)] hover:bg-[var(--accent)] hover:border-[var(--ring)] transition-colors shadow-2xs cursor-pointer"
                >
                  LinkedIn
                </motion.a>
                <motion.a
                  href="https://x.com/Pratham39423901"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -3, scale: 1.05 }}
                  whileTap={{ scale: 0.96 }}
                  className="px-4 py-2 text-xs font-semibold rounded-[var(--radius)] bg-[var(--card)] text-[var(--foreground)] border border-[var(--border)] hover:bg-[var(--accent)] hover:border-[var(--ring)] transition-colors shadow-2xs cursor-pointer"
                >
                  Twitter / X
                </motion.a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.div 
            className="bg-[var(--card)] text-[var(--card-foreground)] border border-[var(--border)] rounded-[var(--radius)] p-6 md:p-8 shadow-2xs hover:border-[var(--ring)] transition-colors"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            {submitted ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-12 text-center space-y-4"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 350, damping: 15 }}
                  className="text-4xl flex justify-center text-emerald-600 dark:text-emerald-400"
                >
                  <FiCheckCircle />
                </motion.div>
                <h3 className="text-xl font-bold text-[var(--foreground)]">Message Sent Successfully!</h3>
                <p className="text-sm text-[var(--body-text)] max-w-sm mx-auto leading-relaxed">
                  Thank you for reaching out. Your inquiry has been delivered directly to my dashboard inbox.
                </p>

                {/* Countdown Timer Badge */}
                <div className="pt-4 flex items-center justify-center">
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--secondary)] border border-[var(--border)] text-xs font-mono text-[var(--foreground)]">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    Form resets in <span className="font-bold text-[var(--foreground)]">{cooldown}s</span>
                  </div>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Hidden honeypot field for basic spam bot filtering */}
                <input
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  value={formData.website}
                  onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                  className="hidden"
                />

                {/* Error Banner */}
                {error && (
                  <div className="p-3 rounded-lg bg-red-50 dark:bg-rose-500/10 border border-red-300 dark:border-rose-500/30 text-red-700 dark:text-rose-400 text-xs font-semibold">
                    {error}
                  </div>
                )}

                <div>
                  <label htmlFor="name" className="block text-xs font-semibold text-[var(--secondary-foreground)] uppercase mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    required
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-[var(--radius)] bg-[var(--input-bg)] border border-[var(--input)] text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--ring)] focus:border-[var(--ring)] transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-xs font-semibold text-[var(--secondary-foreground)] uppercase mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-[var(--radius)] bg-[var(--input-bg)] border border-[var(--input)] text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--ring)] focus:border-[var(--ring)] transition-colors"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label htmlFor="message" className="block text-xs font-semibold text-[var(--secondary-foreground)] uppercase">
                      Message
                    </label>
                    <span className={`text-[11px] font-mono ${
                      formData.message.length > 500 ? 'text-red-600 dark:text-rose-400 font-bold' : 'text-[var(--muted-foreground)]'
                    }`}>
                      {formData.message.length} / 500 chars
                    </span>
                  </div>
                  <textarea
                    id="message"
                    required
                    maxLength={500}
                    rows={4}
                    placeholder="Your message here (max 500 characters)..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-[var(--radius)] bg-[var(--input-bg)] border border-[var(--input)] text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--ring)] focus:border-[var(--ring)] transition-colors resize-none"
                  />
                </div>

                <motion.button
                  type="submit"
                  disabled={loading || cooldown > 0}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-3 px-6 rounded-[var(--radius)] bg-[var(--primary)] text-[var(--primary-foreground)] font-semibold text-sm hover:opacity-90 transition-opacity duration-150 disabled:opacity-50 shadow-sm flex items-center justify-center gap-2 cursor-pointer"
                >
                  {loading ? (
                    <>
                      <svg className="animate-spin h-4 w-4 text-current" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      Sending Message...
                    </>
                  ) : (
                    'Send Message'
                  )}
                </motion.button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
