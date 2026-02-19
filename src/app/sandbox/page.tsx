'use client';

import React, { Suspense, useState } from 'react';
import { motion } from 'framer-motion';
import { Play, Copy, Share2, Code2, BookOpen, Zap } from 'lucide-react';
import dynamic from 'next/dynamic';

const HeroScene = dynamic(
  () => import('@/components/three-js/HeroScene').then(mod => ({ default: mod.HeroScene })),
  { ssr: false, loading: () => <div className="w-full h-80 bg-gradient-to-b from-card to-background" /> }
);

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const modes = [
  {
    title: 'Quick Demo',
    description: 'Pre-built examples with instant execution',
    icon: Zap,
    color: 'cyan',
  },
  {
    title: 'Full Playground',
    description: 'Complete Docker-backed development environment',
    icon: Code2,
    color: 'blue',
  },
  {
    title: 'Guided Tutorial',
    description: 'Step-by-step walkthrough with explanations',
    icon: BookOpen,
    color: 'purple',
  },
];

export default function SandboxPage() {
  const [selectedMode, setSelectedMode] = useState(0);

  return (
    <>
      {/* Hero Section */}
      <section className="relative h-80 md:h-96 overflow-hidden mb-16">
        <div className="absolute inset-0 z-0">
          <Suspense fallback={<div className="w-full h-full bg-gradient-to-b from-card to-background" />}>
            <HeroScene particleCount={300} nodeCount={15} interactive={false} />
          </Suspense>
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background z-1" />

        <div className="relative z-10 h-full flex items-center justify-center">
          <div className="container max-w-screen-2xl px-4 text-center">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              <motion.h1 variants={itemVariants} className="text-5xl md:text-6xl font-bold text-light mb-4">
                Try OpenClaw in Your Browser
              </motion.h1>
              <motion.p variants={itemVariants} className="text-xl text-muted max-w-2xl mx-auto">
                Write, test, and run OpenClaw commands instantly with no installation required
              </motion.p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mode Selector */}
      <section className="relative py-12 border-b border-border">
        <div className="container max-w-screen-2xl">
          <motion.div
            className="grid md:grid-cols-3 gap-6 mb-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {modes.map((mode, idx) => {
              const Icon = mode.icon;
              return (
                <motion.button
                  key={idx}
                  variants={itemVariants}
                  onClick={() => setSelectedMode(idx)}
                  className={`relative p-6 rounded-lg border transition-all duration-300 text-left group ${
                    selectedMode === idx
                      ? 'border-cyan-600 bg-cyan-600/10'
                      : 'border-border/50 bg-card/30 hover:border-cyan-600/50'
                  }`}
                >
                  <Icon className="w-8 h-8 mb-3 transition-colors" style={{
                    color: selectedMode === idx ? '#0a7ea4' : '#8b949e'
                  }} />
                  <h3 className="font-semibold text-light mb-1">{mode.title}</h3>
                  <p className="text-muted text-sm">{mode.description}</p>
                </motion.button>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Sandbox Container */}
      <section className="relative py-20 md:py-32">
        <div className="container max-w-screen-2xl">
          <motion.div
            className="grid lg:grid-cols-2 gap-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {/* Code Editor Placeholder */}
            <div className="rounded-lg border border-border overflow-hidden bg-background">
              <div className="bg-card px-4 py-3 border-b border-border flex items-center justify-between">
                <span className="text-sm font-mono text-muted">main.oclaw</span>
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-emerald-600/50" />
                  <div className="w-3 h-3 rounded-full bg-amber-600/50" />
                  <div className="w-3 h-3 rounded-full bg-red-600/50" />
                </div>
              </div>
              <div className="p-6 h-96 font-mono text-sm text-cyan-400 bg-background overflow-auto">
                <pre>{`# Write your OpenClaw script here
agent = {
  name: "MyAgent",
  skills: ["browser", "search", "exec"],
  rules: [
    "Be helpful",
    "Always verify sources"
  ]
}

# Run with the Play button →`}</pre>
              </div>
            </div>

            {/* Output Terminal */}
            <div className="rounded-lg border border-border overflow-hidden bg-background">
              <div className="bg-card px-4 py-3 border-b border-border flex items-center justify-between">
                <span className="text-sm font-mono text-muted">output.log</span>
                <button className="text-muted hover:text-light transition-colors">✕</button>
              </div>
              <div className="p-6 h-96 font-mono text-sm text-emerald-400 bg-black/50 overflow-auto">
                <div className="space-y-1">
                  <p>$ openclaw run main.oclaw</p>
                  <p className="text-muted mt-4">Parsing script...</p>
                  <p className="text-muted">Initializing agent...</p>
                  <p className="text-muted">Loading skills...</p>
                  <p className="mt-4 text-cyan-400">Ready to execute. Press Play to run.</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Control Panel */}
          <motion.div
            className="mt-8 flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            <button className="group inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg bg-cyan-600 text-white font-semibold hover:bg-cyan-700 transition-all duration-300 hover:shadow-glow">
              <Play className="w-5 h-5" />
              Run Code
              <span className="ml-2 text-sm text-cyan-200">Ctrl + Enter</span>
            </button>
            <button className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg border border-border text-light hover:bg-card/50 font-semibold transition-all duration-300">
              <Copy className="w-5 h-5" />
              Save
            </button>
            <button className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg border border-border text-light hover:bg-card/50 font-semibold transition-all duration-300">
              <Share2 className="w-5 h-5" />
              Share
            </button>
          </motion.div>

          {/* Info Box */}
          <motion.div
            className="mt-8 p-4 rounded-lg border border-cyan-600/30 bg-cyan-600/10 text-cyan-400 text-sm"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
          >
            💡 Tip: This is a demonstration environment. For production use, install OpenClaw locally or deploy to your infrastructure.
          </motion.div>
        </div>
      </section>

      {/* Examples Section */}
      <section className="relative py-20 md:py-32 border-t border-border">
        <div className="container max-w-screen-2xl">
          <motion.h2
            className="text-3xl md:text-4xl font-bold text-light mb-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Example Scripts
          </motion.h2>

          <motion.div
            className="grid md:grid-cols-3 gap-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {[
              { name: 'Hello World', desc: 'Your first OpenClaw agent' },
              { name: 'Web Scraper', desc: 'Extract data from websites' },
              { name: 'Task Automation', desc: 'Automate repetitive tasks' },
            ].map((example, idx) => (
              <motion.button
                key={idx}
                variants={itemVariants}
                className="p-6 rounded-lg border border-border/50 hover:border-cyan-600/50 bg-card/30 text-left transition-all hover:shadow-glow group"
              >
                <h3 className="font-semibold text-light mb-2 group-hover:text-cyan-400 transition-colors">
                  {example.name}
                </h3>
                <p className="text-muted text-sm mb-4">{example.desc}</p>
                <span className="text-cyan-400 text-sm font-medium">Load Example →</span>
              </motion.button>
            ))}
          </motion.div>
        </div>
      </section>
    </>
  );
}
