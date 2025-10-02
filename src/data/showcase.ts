export interface ShowcaseItem {
  title: string;
  description: string;
  href: string;
  gradientFrom: string;
  gradientTo: string;
  icon?: string;
  text?: string;
}

export interface ShowcaseCategory {
  id: string;
  label: string;
  items: ShowcaseItem[];
}

export const showcaseData: ShowcaseCategory[] = [
  {
    id: 'startups',
    label: 'STARTUPS',
    items: [
      {
        title: 'Propel Music',
        description: 'Electronic music platform',
        href: '/work/propel-music',
        gradientFrom: 'from-purple-500',
        gradientTo: 'to-pink-600',
        icon: '🎵',
      },
      {
        title: 'SureThing',
        description: 'Legal tech solution',
        href: '/work/surething',
        gradientFrom: 'from-blue-500',
        gradientTo: 'to-indigo-600',
        icon: '⚖️',
      },
    ],
  },
  {
    id: 'technical',
    label: 'TECHNICAL',
    items: [
      {
        title: 'Full-Stack Development',
        description: 'End-to-end solutions',
        href: '/work/fullstack',
        gradientFrom: 'from-green-500',
        gradientTo: 'to-teal-600',
        icon: '💻',
      },
      {
        title: 'Mobile Apps',
        description: 'iOS & Android development',
        href: '/work/mobile',
        gradientFrom: 'from-orange-500',
        gradientTo: 'to-red-600',
        icon: '📱',
      },
      {
        title: 'Hardware Integration',
        description: 'Bluetooth & NFC systems',
        href: '/work/hardware',
        gradientFrom: 'from-cyan-500',
        gradientTo: 'to-blue-600',
        icon: '🔌',
      },
      {
        title: 'Performance Optimization',
        description: 'Speed & scalability',
        href: '/work/performance',
        gradientFrom: 'from-emerald-500',
        gradientTo: 'to-green-600',
        icon: '⚡',
      },
    ],
  },
  {
    id: 'business',
    label: 'BUSINESS',
    items: [
      {
        title: 'Product Strategy',
        description: 'Technical roadmaps',
        href: '/work/strategy',
        gradientFrom: 'from-violet-500',
        gradientTo: 'to-purple-600',
        icon: '🎯',
      },
      {
        title: 'Startup Consulting',
        description: 'Technical leadership',
        href: '/work/consulting',
        gradientFrom: 'from-amber-500',
        gradientTo: 'to-yellow-600',
        icon: '🚀',
      },
      {
        title: 'Team Building',
        description: 'Technical hiring',
        href: '/work/team-building',
        gradientFrom: 'from-rose-500',
        gradientTo: 'to-pink-600',
        icon: '👥',
      },
    ],
  },
];
