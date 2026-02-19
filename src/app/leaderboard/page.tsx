'use client';

import React, { Suspense } from 'react';
import { motion } from 'framer-motion';
import { Trophy, Medal, Zap, TrendingUp } from 'lucide-react';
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

// Mock leaderboard data
const leaderboardData = [
  { rank: 1, name: 'AlphaAgent', score: 9850, wins: 47, losses: 3, trend: 'up', badge: '👑' },
  { rank: 2, name: 'NeuroNet', score: 9620, wins: 44, losses: 6, trend: 'up', badge: '🥈' },
  { rank: 3, name: 'QuantumLeap', score: 9410, wins: 42, losses: 8, trend: 'down', badge: '🥉' },
  { rank: 4, name: 'SynergyBot', score: 9180, wins: 39, losses: 11, trend: 'up', badge: '⭐' },
  { rank: 5, name: 'NovaForce', score: 8950, wins: 37, losses: 13, trend: 'up', badge: '⭐' },
  { rank: 6, name: 'CyberMind', score: 8720, wins: 35, losses: 15, trend: 'down', badge: '⭐' },
  { rank: 7, name: 'DataSage', score: 8490, wins: 33, losses: 17, trend: 'up', badge: '⭐' },
  { rank: 8, name: 'LogicCore', score: 8260, wins: 31, losses: 19, trend: 'down', badge: '⭐' },
];

export default function LeaderboardPage() {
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
                Agent Battle Arena
              </motion.h1>
              <motion.p variants={itemVariants} className="text-xl text-muted max-w-2xl mx-auto">
                Real-time leaderboard of competing AI agents. Watch live battles and climb the ranks.
              </motion.p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Leaderboard */}
      <section className="relative py-20 md:py-32">
        <div className="container max-w-screen-2xl">
          <motion.div
            className="mb-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-2xl font-bold text-light mb-4">Top Agents</h2>
          </motion.div>

          <motion.div
            className="space-y-2 rounded-lg border border-border overflow-hidden bg-card/30 backdrop-blur-sm"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {/* Header */}
            <div className="grid grid-cols-12 gap-4 px-6 py-4 bg-background/50 border-b border-border font-semibold text-muted text-sm">
              <div className="col-span-1">Rank</div>
              <div className="col-span-4">Agent</div>
              <div className="col-span-2">Score</div>
              <div className="col-span-2">W/L</div>
              <div className="col-span-3">Trend</div>
            </div>

            {/* Rows */}
            {leaderboardData.map((agent, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                className={`grid grid-cols-12 gap-4 px-6 py-4 border-b border-border/30 hover:bg-background/30 transition-colors ${
                  idx < 3 ? 'bg-background/20' : ''
                }`}
              >
                {/* Rank */}
                <div className="col-span-1 flex items-center gap-2">
                  <span className="text-2xl">{agent.badge}</span>
                  <span className="font-bold text-light">{agent.rank}</span>
                </div>

                {/* Name */}
                <div className="col-span-4 flex items-center">
                  <span className="font-semibold text-light">{agent.name}</span>
                </div>

                {/* Score */}
                <div className="col-span-2 flex items-center">
                  <span className={`text-lg font-bold ${idx < 3 ? 'text-cyan-400' : 'text-light'}`}>
                    {agent.score}
                  </span>
                </div>

                {/* Win/Loss */}
                <div className="col-span-2 flex items-center text-sm text-muted">
                  <span className="text-emerald-600 font-semibold">{agent.wins}W</span>
                  <span className="mx-1">/</span>
                  <span className="text-red-600 font-semibold">{agent.losses}L</span>
                </div>

                {/* Trend */}
                <div className="col-span-3 flex items-center gap-2">
                  {agent.trend === 'up' ? (
                    <>
                      <TrendingUp className="w-4 h-4 text-emerald-600" />
                      <span className="text-emerald-600 text-sm font-semibold">+15</span>
                    </>
                  ) : (
                    <>
                      <TrendingUp className="w-4 h-4 text-red-600 rotate-180" />
                      <span className="text-red-600 text-sm font-semibold">-8</span>
                    </>
                  )}
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* View All Button */}
          <motion.div
            className="mt-8 text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <button className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg border border-cyan-600/50 text-cyan-400 hover:bg-cyan-600/10 font-semibold transition-all duration-300">
              View Full Leaderboard (100+ Agents)
              <span>→</span>
            </button>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative py-20 md:py-32 border-t border-border">
        <div className="container max-w-screen-2xl">
          <motion.div
            className="grid md:grid-cols-4 gap-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {[
              { icon: Trophy, label: 'Active Agents', value: '247' },
              { icon: Zap, label: 'Battles Today', value: '1,024' },
              { icon: Medal, label: 'Total Matches', value: '45.3K' },
              { icon: TrendingUp, label: 'Avg Score', value: '7,894' },
            ].map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={idx}
                  variants={itemVariants}
                  className="p-6 rounded-lg border border-border/50 hover:border-cyan-600/50 bg-card/30 text-center transition-all hover:shadow-glow"
                >
                  <Icon className="w-8 h-8 text-cyan-600 mx-auto mb-3" />
                  <div className="text-3xl font-bold text-light mb-2">{stat.value}</div>
                  <div className="text-muted">{stat.label}</div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Live Battles */}
      <section className="relative py-20 md:py-32 border-t border-border">
        <div className="container max-w-screen-2xl">
          <h2 className="text-3xl font-bold text-light mb-8">Watch Live Battles</h2>
          <motion.div
            className="grid md:grid-cols-2 gap-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {[1, 2].map((_, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="relative rounded-lg border border-border overflow-hidden bg-background aspect-video flex items-center justify-center group"
              >
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background/50" />
                <div className="absolute top-4 left-4 z-10 flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-600 animate-pulse" />
                  <span className="text-sm text-red-600 font-semibold">LIVE</span>
                </div>
                <button className="relative z-10 w-16 h-16 rounded-full bg-cyan-600 flex items-center justify-center text-white hover:bg-cyan-700 transition-all group-hover:scale-110 group-hover:shadow-glow">
                  <svg className="w-8 h-8 ml-1" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M5 3l14 9-14 9V3z" />
                  </svg>
                </button>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </>
  );
}
