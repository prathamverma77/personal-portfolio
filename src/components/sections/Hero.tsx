'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, Variants } from 'framer-motion';
import { FiGithub, FiLinkedin, FiMail, FiArrowUpRight, FiTwitter, FiChevronDown } from 'react-icons/fi';
import { useHireMeModal } from '@/context/HireMeModalContext';

/**
 * Hero Section Component
 * 
 * Main landing section featuring developer introduction, bio summary,
 * call-to-action buttons, social contact links, and a minimalist
 * 3D clay developer avatar portrait.
 */
const Hero = () => {
    const { openModal } = useHireMeModal();
    const [resumeUrl, setResumeUrl] = useState('/resume');

    useEffect(() => {
        const fetchActiveResume = async () => {
            try {
                const res = await fetch('/api/resume/active', { cache: 'no-store' });
                const data = await res.json();
                if (res.ok && data.success && data.resume?.url) {
                    setResumeUrl(data.resume.url);
                }
            } catch (err) {
                console.error('Failed to pre-fetch active resume:', err);
            }
        };
        fetchActiveResume();
    }, []);

    // Framer Motion staggered container variants
    const containerVariants: Variants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.12,
                delayChildren: 0.1,
            },
        },
    };

    const itemVariants: Variants = {
        hidden: { opacity: 0, y: 24 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.6, ease: 'easeOut' },
        },
    };

    return (
        <section id="hero" className="w-full min-h-[90vh] lg:min-h-[calc(100vh-4rem)] flex flex-col justify-between items-center relative bg-[var(--background)] text-[var(--foreground)] overflow-hidden py-12 lg:py-8">
            {/* Main Content Layout Container */}
            <div className="relative z-10 w-full max-w-6xl mx-auto px-4 flex flex-col-reverse lg:flex-row items-center justify-between gap-8 lg:gap-12 my-auto">
                {/* Left Column: Developer Information & Bio */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="max-w-2xl text-center lg:text-left"
                >
                    {/* Live Availability Pill */}
                    <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#BDD1BF] dark:border-[var(--border)] bg-[#E3EDE4] dark:bg-[var(--card)] text-xs font-semibold mb-4 shadow-2xs">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500/60 dark:bg-emerald-400 opacity-75" />
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-700 dark:bg-emerald-500" />
                        </span>
                        <span className="text-[#234E2E] dark:text-[var(--muted-foreground)]">Open to Software Engineering Opportunities</span>
                    </motion.div>

                    {/* Greeting Header */}
                    <motion.p variants={itemVariants} className="text-base sm:text-lg md:text-xl font-medium text-[var(--body-text)] mb-0.5 sm:mb-2">
                        Hi, I&apos;m
                    </motion.p>

                    {/* Developer Name */}
                    <motion.h1 variants={itemVariants} className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight mb-1 sm:mb-3 text-[var(--foreground)]">
                        Pratham Verma
                    </motion.h1>

                    {/* Primary Role / Title */}
                    <motion.h2 variants={itemVariants} className="text-lg sm:text-2xl font-semibold text-[var(--body-text)] mb-4 sm:mb-6 tracking-wide">
                        Software Engineer — Full Stack
                    </motion.h2>

                    {/* Short Introduction Paragraph */}
                    <motion.p variants={itemVariants} className="text-sm sm:text-lg text-[var(--body-text)] mb-6 sm:mb-8 leading-relaxed max-w-xl">
                        I build end-to-end web applications, from modern frontend interfaces to backend services, real-time systems, and database-driven architectures. My primary stack includes{' '}
                        <span className="text-[var(--foreground)] font-medium">TypeScript</span>,{' '}
                        <span className="text-[var(--foreground)] font-medium">Next.js</span>,{' '}
                        <span className="text-[var(--foreground)] font-medium">Node.js</span>, and{' '}
                        <span className="text-[var(--foreground)] font-medium">Python/FastAPI</span>.
                    </motion.p>

                    {/* Call to Action (CTA) Buttons */}
                    <motion.div variants={itemVariants} className="flex flex-wrap items-center justify-center lg:justify-start gap-4 mb-8">
                        {/* Hire Me CTA Button */}
                        <motion.button
                            onClick={openModal}
                            whileHover={{ scale: 1.05, y: -2 }}
                            whileTap={{ scale: 0.96 }}
                            className="bg-[var(--primary)] text-[var(--primary-foreground)] font-bold px-6 py-3 rounded-[var(--radius)] text-base hover:opacity-90 transition-opacity duration-150 shadow-xs dark:shadow-md inline-flex items-center gap-2 cursor-pointer"
                        >
                            Hire Me
                        </motion.button>
                        {/* Resume Download Link */}
                        <motion.a
                            href={resumeUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ scale: 1.05, y: -2 }}
                            whileTap={{ scale: 0.96 }}
                            className="bg-[var(--card)] text-[var(--foreground)] font-medium px-6 py-3 rounded-[var(--radius)] text-base border border-[var(--border)] hover:bg-[var(--accent)] hover:border-[var(--ring)] transition-colors duration-150 inline-flex items-center gap-2 cursor-pointer shadow-2xs"
                        >
                            Resume <FiArrowUpRight className="text-lg" />
                        </motion.a>
                    </motion.div>

                    {/* Social Media & Contact Links */}
                    <motion.div variants={itemVariants} className="flex flex-wrap items-center justify-center lg:justify-start gap-3 text-sm font-medium">
                        {/* GitHub Profile */}
                        <motion.a
                            href="https://github.com/prathamverma77"
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ y: -3, scale: 1.04 }}
                            whileTap={{ scale: 0.96 }}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[var(--border)] bg-[var(--card)] hover:bg-[var(--accent)] hover:border-[var(--ring)] text-[var(--foreground)] transition-colors duration-150 shadow-2xs"
                        >
                            <FiGithub className="text-base" /> GitHub
                        </motion.a>
                        {/* LinkedIn Profile */}
                        <motion.a
                            href="https://www.linkedin.com/in/prathamverma77/"
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ y: -3, scale: 1.04 }}
                            whileTap={{ scale: 0.96 }}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[var(--border)] bg-[var(--card)] hover:bg-[var(--accent)] hover:border-[var(--ring)] text-[var(--foreground)] transition-colors duration-150 shadow-2xs"
                        >
                            <FiLinkedin className="text-base text-[var(--foreground)]" /> LinkedIn
                        </motion.a>
                        {/* Twitter / X Profile */}
                        <motion.a
                            href="https://x.com/Pratham39423901"
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ y: -3, scale: 1.04 }}
                            whileTap={{ scale: 0.96 }}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[var(--border)] bg-[var(--card)] hover:bg-[var(--accent)] hover:border-[var(--ring)] text-[var(--foreground)] transition-colors duration-150 shadow-2xs"
                        >
                            <FiTwitter className="text-base text-[var(--foreground)]" /> Twitter / X
                        </motion.a>
                        {/* Direct Email */}
                        <motion.a
                            href="mailto:prathamverma1980@gmail.com"
                            whileHover={{ y: -3, scale: 1.04 }}
                            whileTap={{ scale: 0.96 }}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[var(--border)] bg-[var(--card)] hover:bg-[var(--accent)] hover:border-[var(--ring)] text-[var(--foreground)] transition-colors duration-150 shadow-2xs"
                        >
                            <FiMail className="text-base text-[var(--foreground)]" /> Email
                        </motion.a>
                    </motion.div>
                </motion.div>

                {/* Right Column: Minimalist 3D Developer Avatar */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, ease: 'easeOut' }}
                    className="relative w-56 h-56 sm:w-68 sm:h-68 md:w-[320px] md:h-[320px] lg:w-[360px] lg:h-[360px] rounded-full overflow-hidden border border-[var(--border)] bg-[#ECEBE7] shadow-xs dark:shadow-sm shrink-0"
                >
                    <Image
                        src="/avatar-3d.jpg"
                        alt="Pratham Verma 3D clay developer avatar"
                        fill
                        priority
                        sizes="(max-width: 640px) 224px, (max-width: 768px) 272px, (max-width: 1024px) 320px, 360px"
                        className="object-cover object-center"
                    />
                </motion.div>
            </div>

            {/* Scroll Down Prompt Indicator */}
            <motion.a
                href="#about"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8, duration: 0.6 }}
                className="relative z-10 hidden sm:flex flex-col items-center gap-1.5 text-xs text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors mt-8 group cursor-pointer"
            >
                <span className="tracking-widest uppercase text-[10px] font-semibold">Scroll to explore</span>
                <motion.div
                    animate={{ y: [0, 6, 0] }}
                    transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
                >
                    <FiChevronDown className="text-base group-hover:text-[var(--foreground)] transition-colors" />
                </motion.div>
            </motion.a>
        </section>
    );
};

export default Hero;
