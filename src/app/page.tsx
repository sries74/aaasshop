'use client';

import React, { Suspense, useRef } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Zap, BookOpen, Code2, Trophy, Sparkles } from 'lucide-react';
import dynamic from 'next/dynamic';

// Dynamically import Three.js components (disable SSR for Three.js)
const HeroScene = dynamic(
  () => import('@/components/three-js/HeroScene').then(mod => ({ default: mod.HeroScene })),
  {
    ssr: false,
    loading: () => <div className="w-full h-screen bg-gradient-to-b from-background to-card animate-pulse" />,
  }
);

// Metadata is handled by layout.tsx

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.3,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: 'easeOut' },
  },
};

const stats = [
  { label: 'Tools', value: '50+' },
  { label: 'Skills', value: '30+' },
  { label: 'Rules', value: '20+' },
  { label: 'Workflows', value: '25+' },
];

const features = [
  {
    icon: BookOpen,
    title: 'Learn OpenClaw',
    description: 'Master agent development patterns, configuration, and best practices through comprehensive documentation.',
  },
  {
    icon: Code2,
    title: 'Ready-to-Deploy',
    description: 'Curated collection of production-ready skills, tools, and workflows you can use immediately.',
  },
  {
    icon: Zap,
    title: 'Powerful Integration',
    description: 'Seamlessly integrate OpenClaw with your existing projects and workflows.',
  },
  {
    icon: Trophy,
    title: 'Compete & Grow',
    description: 'Join the Agent Battle Arena and showcase your AI agent implementations on the leaderboard.',
  },
];

export default function Home() {
  return (
    <>
      {/* Hero Section with Three.js Background */}
      <section className="relative h-screen overflow-hidden">
        {/* 3D Background Scene */}
        <div className="absolute inset-0 z-0">
          <Suspense fallback={<div className="w-full h-full bg-gradient-to-b from-background to-card" />}>
            <HeroScene particleCount={800} nodeCount={40} interactive={true} />
          </Suspense>
        </div>

        {/* Gradient Overlay */}
        <div className="absolute inset-0 z-1 bg-gradient-to-b from-transparent via-transparent to-background" />

        {/* Content */}
        <div className="relative z-10 h-full flex items-center justify-center">
          <div className="container max-w-screen-2xl px-4">
            <motion.div
              className="max-w-3xl mx-auto text-center"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              {/* Badge */}
              <motion.div
                variants={itemVariants}
                className="mb-6 inline-flex items-center gap-2 px-4 py-2 rounded-full border border-cyan-600/30 bg-cyan-600/10 backdrop-blur-sm"
              >
                <Sparkles className="w-4 h-4 text-cyan-600" />
                <span className="text-sm font-medium text-cyan-400">Premium Edition 2026</span>
              </motion.div>

              {/* Main Headline */}
              <motion.h1
                variants={itemVariants}
                className="text-5xl md:text-7xl font-bold leading-tight mb-6 text-light"
              >
                Build Intelligent{' '}
                <span className="bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent">
                  AI Agents
                </span>
              </motion.h1>

              {/* Subheading */}
              <motion.p
                variants={itemVariants}
                className="text-xl md:text-2xl text-muted mb-8 max-w-2xl mx-auto leading-relaxed"
              >
                Complete education hub for mastering OpenClaw, building powerful AI agents, and competing in the Agent Battle Arena.
              </motion.p>

              {/* CTA Buttons */}
              <motion.div
                variants={itemVariants}
                className="flex flex-col sm:flex-row gap-4 justify-center"
              >
                <Link
                  href="/tools"
                  className="group relative inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg bg-cyan-600 text-white font-semibold hover:bg-cyan-700 transition-all duration-300 hover:shadow-glow"
                >
                  Explore Tools
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  href="/sandbox"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg border border-cyan-600/50 text-cyan-400 font-semibold hover:bg-cyan-600/10 backdrop-blur-sm transition-all duration-300"
                >
                  Try Sandbox
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </motion.div>

              {/* Scroll Indicator */}
              <motion.div
                variants={itemVariants}
                className="mt-12 flex justify-center"
              >
                <motion.div
                  animate={{ y: [0, 8, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="text-muted"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                  </svg>
                </motion.div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative py-16 md:py-24">
        <div className="container max-w-screen-2xl">
          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
          >
            {stats.map((stat, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-bold text-cyan-600 mb-2">
                  {stat.value}
                </div>
                <div className="text-muted text-sm md:text-base">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative py-20 md:py-32 border-t border-border">
        <div className="container max-w-screen-2xl">
          <motion.div
            className="max-w-3xl mx-auto mb-16 text-center"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
          >
            <motion.h2
              variants={itemVariants}
              className="text-4xl md:text-5xl font-bold text-light mb-4"
            >
              Everything You Need
            </motion.h2>
            <motion.p
              variants={itemVariants}
              className="text-xl text-muted"
            >
              A complete platform for learning, building, and deploying AI agents
            </motion.p>
          </motion.div>

          <motion.div
            className="grid md:grid-cols-2 gap-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
          >
            {features.map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={idx}
                  variants={itemVariants}
                  className="group relative p-6 rounded-lg border border-border/50 hover:border-cyan-600/50 bg-card/30 backdrop-blur-sm transition-all duration-300 hover:shadow-glow"
                >
                  {/* Gradient background on hover */}
                  <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-cyan-600/0 to-purple-600/0 group-hover:from-cyan-600/5 group-hover:to-purple-600/5 transition-all duration-300 pointer-events-none" />

                  <div className="relative z-10">
                    <Icon className="w-8 h-8 text-cyan-600 mb-4 group-hover:text-cyan-400 transition-colors" />
                    <h3 className="text-xl font-semibold text-light mb-2">{feature.title}</h3>
                    <p className="text-muted leading-relaxed">{feature.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-20 md:py-32">
        <div className="container max-w-screen-2xl">
          <motion.div
            className="max-w-3xl mx-auto text-center"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.h2
              variants={itemVariants}
              className="text-4xl md:text-5xl font-bold text-light mb-4"
            >
              Ready to Get Started?
            </motion.h2>
            <motion.p
              variants={itemVariants}
              className="text-xl text-muted mb-8"
            >
              Join developers building the future of AI with OpenClaw. Start learning today.
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Link
                href="/install"
                className="group inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg bg-cyan-600 text-white font-semibold hover:bg-cyan-700 transition-all duration-300 hover:shadow-glow"
              >
                Get Started
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/leaderboard"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg border border-border hover:border-cyan-600/50 text-light hover:bg-card/50 font-semibold transition-all duration-300"
              >
                View Leaderboard
                <Trophy className="w-5 h-5" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'EducationalOrganization',
            name: 'botb.cloud',
            url: 'https://botb.cloud',
            description: 'Premium AI Agent Education Hub powered by OpenClaw',
            image: 'https://botb.cloud/og-image.png',
            logo: { '@type': 'ImageObject', url: 'https://botb.cloud/logo.png' },
            contactPoint: {
              '@type': 'ContactPoint',
              contactType: 'Support',
              url: 'https://botb.cloud',
            },
          }),
        }}
      />
    </>
  );
}
