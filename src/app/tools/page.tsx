'use client';

import React, { useState, useMemo, Suspense, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search, Code2, Zap, BookOpen } from 'lucide-react';
import dynamic from 'next/dynamic';

const HeroScene = dynamic(
  () => import('@/components/three-js/HeroScene').then(mod => ({ default: mod.HeroScene })),
  { ssr: false, loading: () => <div className="w-full h-96 bg-gradient-to-b from-card to-background" /> }
);

interface Tool {
  id: string;
  name: string;
  category: string;
  summary: string;
  description: string;
  useCases?: string[];
  example?: string;
}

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

export default function ToolsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [toolsData, setToolsData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/data/tools.json')
      .then(res => res.json())
      .then(data => {
        setToolsData(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Failed to load tools data', err);
        setLoading(false);
      });
  }, []);

  // Safely extract tools
  const tools: Tool[] = useMemo(() => {
    if (!toolsData || !('tools' in toolsData)) return [];
    return (toolsData.tools as Tool[]) || [];
  }, [toolsData]);

  const categories = useMemo(() => {
    if (!toolsData || !('categories' in toolsData)) return [];
    return toolsData.categories as Array<{ id: string; name: string; description: string }>;
  }, [toolsData]);

  const filteredTools = useMemo(() => {
    return tools.filter((tool) => {
      const matchesSearch = tool.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tool.summary.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = !selectedCategory || tool.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [tools, searchQuery, selectedCategory]);

  return (
    <>
      {/* Hero Section */}
      <section className="relative h-80 md:h-96 overflow-hidden mb-16">
        <div className="absolute inset-0 z-0">
          <Suspense fallback={<div className="w-full h-full bg-gradient-to-b from-card to-background" />}>
            <HeroScene particleCount={400} nodeCount={20} interactive={false} />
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
                Explore OpenClaw's Powerful Toolkit
              </motion.h1>
              <motion.p variants={itemVariants} className="text-xl text-muted max-w-2xl mx-auto">
                Discover 50+ tools and features for building, automating, and managing AI agents
              </motion.p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Search and Filter */}
      <section className="relative py-12 border-b border-border">
        <div className="container max-w-screen-2xl">
          <motion.div
            className="max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* Search Input */}
            <div className="relative mb-6">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted w-5 h-5" />
              <input
                type="text"
                placeholder="Search tools..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-lg border border-border bg-card text-light placeholder-muted focus:outline-none focus:ring-2 focus:ring-cyan-600 focus:border-transparent transition-all"
              />
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setSelectedCategory(null)}
                className={`px-4 py-2 rounded-lg transition-all ${
                  selectedCategory === null
                    ? 'bg-cyan-600 text-white'
                    : 'border border-border text-muted hover:border-cyan-600/50 bg-card/30'
                }`}
              >
                All Tools
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(selectedCategory === cat.id ? null : cat.id)}
                  className={`px-4 py-2 rounded-lg transition-all ${
                    selectedCategory === cat.id
                      ? 'bg-cyan-600 text-white'
                      : 'border border-border text-muted hover:border-cyan-600/50 bg-card/30'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Tools Grid */}
      <section className="relative py-20 md:py-32">
        <div className="container max-w-screen-2xl">
          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
          >
            {filteredTools.length > 0 ? (
              filteredTools.map((tool) => (
                <motion.div
                  key={tool.id}
                  variants={itemVariants}
                  className="group relative p-6 rounded-lg border border-border/50 hover:border-cyan-600/50 bg-card/30 backdrop-blur-sm transition-all duration-300 hover:shadow-glow hover:-translate-y-1"
                  whileHover={{ y: -4 }}
                  transition={{ type: 'spring', damping: 15 }}
                >
                  <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-cyan-600/0 to-purple-600/0 group-hover:from-cyan-600/5 group-hover:to-purple-600/5 transition-all duration-300 pointer-events-none" />

                  <div className="relative z-10">
                    {/* Icon */}
                    <div className="w-10 h-10 rounded-lg bg-cyan-600/20 text-cyan-400 flex items-center justify-center mb-4 group-hover:bg-cyan-600/30 transition-colors">
                      <Code2 className="w-5 h-5" />
                    </div>

                    {/* Title and Category */}
                    <h3 className="text-lg font-semibold text-light mb-1">{tool.name}</h3>
                    <div className="text-xs text-cyan-400 mb-3 uppercase tracking-wider">
                      {categories.find(c => c.id === tool.category)?.name || tool.category}
                    </div>

                    {/* Description */}
                    <p className="text-muted text-sm mb-4 leading-relaxed line-clamp-3">
                      {tool.summary || tool.description}
                    </p>

                    {/* Use Cases */}
                    {tool.useCases && tool.useCases.length > 0 && (
                      <div className="mb-4">
                        <div className="text-xs font-semibold text-light mb-2">Use Cases:</div>
                        <ul className="space-y-1">
                          {tool.useCases.slice(0, 2).map((useCase, idx) => (
                            <li key={idx} className="text-xs text-muted flex items-start gap-2">
                              <span className="text-cyan-600 mt-0.5">•</span>
                              <span className="line-clamp-1">{useCase}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* CTA */}
                    <button className="text-cyan-400 hover:text-cyan-300 text-sm font-medium transition-colors flex items-center gap-2 group/btn">
                      Learn More
                      <span className="group-hover/btn:translate-x-1 transition-transform">→</span>
                    </button>
                  </div>
                </motion.div>
              ))
            ) : (
              <div className="col-span-full text-center py-12">
                <p className="text-muted text-lg">No tools found matching your search.</p>
              </div>
            )}
          </motion.div>

          {/* Results Count */}
          <motion.div
            className="text-center mt-12 text-muted"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            Showing {filteredTools.length} of {tools.length} tools
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-20 md:py-32 border-t border-border">
        <div className="container max-w-screen-2xl">
          <motion.div
            className="max-w-2xl mx-auto text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl font-bold text-light mb-4">Ready to dive deeper?</h2>
            <p className="text-xl text-muted mb-8">
              Explore the full documentation to master all available tools and features.
            </p>
            <button className="inline-flex items-center gap-2 px-8 py-4 rounded-lg bg-cyan-600 text-white font-semibold hover:bg-cyan-700 transition-all duration-300 hover:shadow-glow">
              View Full Documentation
              <span>→</span>
            </button>
          </motion.div>
        </div>
      </section>
    </>
  );
}
