'use client';

import React, { Suspense } from 'react';
import { motion } from 'framer-motion';
import { Download, CheckCircle, Copy, Code2 } from 'lucide-react';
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

const installMethods = [
  {
    title: 'npm (Recommended)',
    description: 'Install OpenClaw via npm package manager',
    command: 'npm install -g openclaw',
    icon: Code2,
  },
  {
    title: 'Homebrew (macOS)',
    description: 'Install using Homebrew for macOS users',
    command: 'brew install openclaw',
    icon: Download,
  },
  {
    title: 'Docker',
    description: 'Run OpenClaw in an isolated Docker container',
    command: 'docker run -it openclaw/openclaw:latest',
    icon: Code2,
  },
];

export default function InstallPage() {
  const [copiedIdx, setCopiedIdx] = React.useState<number | null>(null);

  const copyToClipboard = (text: string, idx: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIdx(idx);
    setTimeout(() => setCopiedIdx(null), 2000);
  };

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
                Get Started in Minutes
              </motion.h1>
              <motion.p variants={itemVariants} className="text-xl text-muted max-w-2xl mx-auto">
                Install OpenClaw and start building AI agents with our step-by-step guide
              </motion.p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Installation Methods */}
      <section className="relative py-20 md:py-32">
        <div className="container max-w-screen-2xl">
          <motion.div
            className="grid md:grid-cols-3 gap-8 mb-16"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
          >
            {installMethods.map((method, idx) => {
              const Icon = method.icon;
              return (
                <motion.div
                  key={idx}
                  variants={itemVariants}
                  className="group p-8 rounded-lg border border-border/50 hover:border-cyan-600/50 bg-card/30 backdrop-blur-sm transition-all duration-300 hover:shadow-glow"
                >
                  <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-cyan-600/0 to-purple-600/0 group-hover:from-cyan-600/5 group-hover:to-purple-600/5 transition-all duration-300 pointer-events-none" />

                  <div className="relative z-10">
                    <Icon className="w-8 h-8 text-cyan-600 mb-4 group-hover:text-cyan-400 transition-colors" />
                    <h3 className="text-2xl font-semibold text-light mb-2">{method.title}</h3>
                    <p className="text-muted mb-6">{method.description}</p>

                    {/* Code Block */}
                    <div className="mb-4 relative">
                      <div className="bg-background border border-border rounded-lg p-4 font-mono text-sm text-cyan-400 break-all">
                        {method.command}
                      </div>
                      <button
                        onClick={() => copyToClipboard(method.command, idx)}
                        className="absolute top-2 right-2 p-2 rounded hover:bg-card transition-colors"
                        aria-label="Copy command"
                      >
                        {copiedIdx === idx ? (
                          <CheckCircle className="w-5 h-5 text-emerald-600" />
                        ) : (
                          <Copy className="w-5 h-5 text-muted hover:text-light" />
                        )}
                      </button>
                    </div>

                    <div className="text-sm text-muted">
                      {copiedIdx === idx ? '✓ Copied!' : 'Click to copy'}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Next Steps */}
          <motion.div
            className="max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h2 className="text-3xl font-bold text-light mb-8">What's Next?</h2>
            <div className="space-y-6">
              {[
                { step: 1, title: 'Verify Installation', desc: 'Run `openclaw --version` to confirm installation' },
                { step: 2, title: 'Create Your First Agent', desc: 'Follow the quick start guide to build your first agent' },
                { step: 3, title: 'Explore the Sandbox', desc: 'Test your agent in the interactive sandbox environment' },
                { step: 4, title: 'Deploy & Share', desc: 'Deploy your agent and join the leaderboard competition' },
              ].map((item, idx) => (
                <motion.div
                  key={idx}
                  className="flex gap-4 p-4 rounded-lg border border-border/30 bg-card/20 hover:bg-card/40 transition-colors"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * idx }}
                >
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-cyan-600/20 text-cyan-400 font-semibold">
                      {item.step}
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-light mb-1">{item.title}</h3>
                    <p className="text-muted text-sm">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-20 md:py-32 border-t border-border">
        <div className="container max-w-screen-2xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl font-bold text-light mb-4">Need Help?</h2>
            <p className="text-xl text-muted mb-8 max-w-2xl mx-auto">
              Check out our documentation or join the community for support
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-4 rounded-lg bg-cyan-600 text-white font-semibold hover:bg-cyan-700 transition-all duration-300 hover:shadow-glow">
                View Documentation
              </button>
              <button className="px-8 py-4 rounded-lg border border-border text-light hover:bg-card/50 font-semibold transition-all duration-300">
                Join Community
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
