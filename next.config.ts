import type { NextConfig } from 'next';

export default {
  output: 'export',
  agentRules: false,
  experimental: { agentUpgrade: false },
} satisfies NextConfig;
