'use client';

import React, { Suspense, useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Code2, Copy, CheckCircle } from 'lucide-react';
import dynamic from 'next/dynamic';

const HeroScene = dynamic(
  () => import('@/components/three-js/HeroScene').then(mod => ({ default: mod.HeroScene })),
  { ssr: false, loading: () => <div className="w-full h-80 bg-gradient-to-b from-card to-background" /> }
);

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const configVariables = [
  { name: 'OPENCLAW_DEBUG', type: 'boolean', desc: 'Enable debug logging', example: 'true' },
  { name: 'OPENCLAW_TIMEOUT', type: 'number', desc: 'Default command timeout (ms)', example: '30000' },
  { name: 'OPENCLAW_LOG_LEVEL', type: 'string', desc: 'Log verbosity level', example: 'info' },
  { name: 'MAX_MEMORY', type: 'string', desc: 'Memory limit for agents', example: '512MB' },
  { name: 'MAX_WORKERS', type: 'number', desc: 'Worker pool size', example: '4' },
  { name: 'WEBSOCKET_URL', type: 'string', desc: 'Gateway WebSocket endpoint', example: 'ws://localhost:3000' },
];

export default function ConfigPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedIdx, setCopiedIdx] = React.useState<number | null>(null);

  const copyToClipboard = (text: string, idx: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIdx(idx);
    setTimeout(() => setCopiedIdx(null), 2000);
  };

  const filteredVars = configVariables.filter(
    (v) => v.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      v.desc.toLowerCase().includes(searchQuery.toLowerCase())
  );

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
                Master OpenClaw Configuration
              </motion.h1>
              <motion.p variants={itemVariants} className="text-xl text-muted max-w-2xl mx-auto">
                Explore all available configuration options and environment variables
              </motion.p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Configuration Explorer */}
      <section className="relative py-20 md:py-32">
        <div className="container max-w-screen-2xl">
          <motion.div
            className="max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {/* Search */}
            <div className="relative mb-8">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted w-5 h-5" />
              <input
                type="text"
                placeholder="Search configuration variables..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-lg border border-border bg-card text-light placeholder-muted focus:outline-none focus:ring-2 focus:ring-cyan-600 focus:border-transparent transition-all"
              />
            </div>

            {/* Variables Grid */}
            <motion.div
              className="space-y-4"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {filteredVars.map((variable, idx) => (
                <motion.div
                  key={idx}
                  variants={itemVariants}
                  className="p-6 rounded-lg border border-border/50 hover:border-cyan-600/50 bg-card/30 backdrop-blur-sm transition-all hover:shadow-glow"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <code className="text-cyan-400 font-semibold text-lg">{variable.name}</code>
                        <span className="px-2 py-1 rounded text-xs bg-purple-600/20 text-purple-400">
                          {variable.type}
                        </span>
                      </div>
                      <p className="text-muted text-sm">{variable.desc}</p>
                    </div>
                  </div>

                  {/* Example */}
                  <div className="mt-4 relative">
                    <div className="text-xs text-muted mb-2">Example:</div>
                    <div className="relative bg-background border border-border rounded-lg p-4 font-mono text-sm text-cyan-400">
                      <code>{variable.name}={variable.example}</code>
                      <button
                        onClick={() => copyToClipboard(`${variable.name}=${variable.example}`, idx)}
                        className="absolute top-2 right-2 p-2 rounded hover:bg-card transition-colors"
                        aria-label="Copy"
                      >
                        {copiedIdx === idx ? (
                          <CheckCircle className="w-5 h-5 text-emerald-600" />
                        ) : (
                          <Copy className="w-5 h-5 text-muted hover:text-light" />
                        )}
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {filteredVars.length === 0 && (
              <motion.div
                className="text-center py-12 text-muted"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                No configuration variables found matching "{searchQuery}"
              </motion.div>
            )}
          </motion.div>
        </div>
      </section>

      {/* Configuration File Templates */}
      <section className="relative py-20 md:py-32 border-t border-border">
        <div className="container max-w-screen-2xl">
          <motion.h2
            className="text-3xl font-bold text-light mb-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Configuration Templates
          </motion.h2>

          <motion.div
            className="grid md:grid-cols-2 gap-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {[
              { name: 'Development', desc: 'Local development environment' },
              { name: 'Production', desc: 'Optimized for production use' },
            ].map((template, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="p-6 rounded-lg border border-border/50 hover:border-cyan-600/50 bg-card/30 transition-all"
              >
                <h3 className="text-lg font-semibold text-light mb-3">{template.name}</h3>
                <p className="text-muted text-sm mb-4">{template.desc}</p>
                <button className="text-cyan-400 hover:text-cyan-300 font-medium text-sm transition-colors">
                  Download Template →
                </button>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </>
  );
}
