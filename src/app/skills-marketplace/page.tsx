'use client';

import React, { useState, useMemo, Suspense, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Star, Download, Search, Zap } from 'lucide-react';
import dynamic from 'next/dynamic';

const HeroScene = dynamic(
  () => import('@/components/three-js/HeroScene').then(mod => ({ default: mod.HeroScene })),
  { ssr: false, loading: () => <div className="w-full h-96 bg-gradient-to-b from-card to-background" /> }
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

interface Skill {
  name: string;
  emoji?: string;
  description: string;
  useCases?: string[];
}

export default function SkillsMarketplacePage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [skillsData, setSkillsData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/data/skills.json')
      .then(res => res.json())
      .then(data => {
        setSkillsData(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Failed to load skills data', err);
        setLoading(false);
      });
  }, []);

  const categories = useMemo(() => {
    if (!skillsData || !('skillCategories' in skillsData)) return [];
    return (skillsData.skillCategories as Array<{ category: string; skills: Skill[] }>) || [];
  }, [skillsData]);

  const allSkills = useMemo(() => {
    return categories.flatMap((cat) =>
      (cat.skills || []).map((skill) => ({ ...skill, category: cat.category }))
    );
  }, [categories]);

  const filteredSkills = useMemo(() => {
    return allSkills.filter((skill: any) => {
      const matchesSearch = skill.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        skill.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = !selectedCategory || skill.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [allSkills, searchQuery, selectedCategory]);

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
                50+ Skills. Infinite Possibilities
              </motion.h1>
              <motion.p variants={itemVariants} className="text-xl text-muted max-w-2xl mx-auto">
                Discover and install skills to expand your agent's capabilities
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
                placeholder="Search skills..."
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
                All Categories
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.category}
                  onClick={() => setSelectedCategory(selectedCategory === cat.category ? null : cat.category)}
                  className={`px-4 py-2 rounded-lg transition-all ${
                    selectedCategory === cat.category
                      ? 'bg-cyan-600 text-white'
                      : 'border border-border text-muted hover:border-cyan-600/50 bg-card/30'
                  }`}
                >
                  {cat.category}
                </button>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Skills Grid */}
      <section className="relative py-20 md:py-32">
        <div className="container max-w-screen-2xl">
          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
          >
            {filteredSkills.length > 0 ? (
              filteredSkills.map((skill: any, idx) => (
                <motion.div
                  key={idx}
                  variants={itemVariants}
                  className="group relative p-6 rounded-lg border border-border/50 hover:border-cyan-600/50 bg-card/30 backdrop-blur-sm transition-all duration-300 hover:shadow-glow hover:-translate-y-1"
                  whileHover={{ y: -4 }}
                  transition={{ type: 'spring', damping: 15 }}
                >
                  <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-cyan-600/0 to-purple-600/0 group-hover:from-cyan-600/5 group-hover:to-purple-600/5 transition-all duration-300 pointer-events-none" />

                  <div className="relative z-10">
                    {/* Icon and Title */}
                    <div className="flex items-start justify-between mb-3">
                      <div className="text-4xl">{skill.emoji || '⚙️'}</div>
                      <Star className="w-5 h-5 text-amber-600" />
                    </div>

                    <h3 className="text-lg font-semibold text-light mb-2">{skill.name}</h3>
                    <div className="text-xs text-cyan-400 mb-3 uppercase tracking-wider">
                      {skill.category}
                    </div>

                    {/* Description */}
                    <p className="text-muted text-sm mb-4 leading-relaxed line-clamp-2">
                      {skill.description}
                    </p>

                    {/* Use Cases */}
                    {skill.useCases && skill.useCases.length > 0 && (
                      <div className="mb-4">
                        <div className="text-xs font-semibold text-light mb-2">Use Cases:</div>
                        <ul className="space-y-1">
                          {skill.useCases.slice(0, 2).map((useCase: string, idx: number) => (
                            <li key={idx} className="text-xs text-muted flex items-start gap-2">
                              <span className="text-cyan-600 mt-0.5">•</span>
                              <span className="line-clamp-1">{useCase}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* CTA Button */}
                    <button className="w-full mt-4 py-2 rounded-lg border border-cyan-600/30 text-cyan-400 hover:bg-cyan-600/10 font-medium text-sm transition-all flex items-center justify-center gap-2 group/btn">
                      <Download className="w-4 h-4" />
                      Install Skill
                    </button>
                  </div>
                </motion.div>
              ))
            ) : (
              <div className="col-span-full text-center py-12">
                <p className="text-muted text-lg">No skills found matching your search.</p>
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
            Showing {filteredSkills.length} of {allSkills.length} skills
          </motion.div>
        </div>
      </section>
    </>
  );
}
