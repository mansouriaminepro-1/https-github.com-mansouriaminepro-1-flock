export interface CommunityPost {
  id: string;
  category: 'Question' | 'Win' | 'Resource' | 'Discussion' | 'Announcement';
  title: string;
  authorName: string;
  authorAvatar: string;
  timestamp: string;
  preview: string;
  tags: string[];
  upvotes: number;
  comments: number;
  views: number;
  isFeatured?: boolean;
}

export const communityPosts: CommunityPost[] = [
  {
    id: 'f1',
    category: 'Announcement',
    title: 'Introducing the New Complete Next.js App Router Architecture Guide',
    authorName: 'Alex Rivera',
    authorAvatar: 'https://i.pravatar.cc/150?u=a042581f4e29026024d',
    timestamp: '2 hours ago',
    preview: 'After three months of research and building production applications, I am incredibly excited to share our comprehensive blueprint for scaling Next.js applications using the App Router. This covers server components, advanced caching patterns, and state synchronization.',
    tags: ['Next.js', 'Architecture', 'React', 'Blueprint'],
    upvotes: 482,
    comments: 86,
    views: 1205,
    isFeatured: true,
  },
  {
    id: 'p1',
    category: 'Question',
    title: 'How did you get your first major freelance coaching clients?',
    authorName: 'Sarah Chen',
    authorAvatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704d',
    timestamp: '4 hours ago',
    preview: 'Looking for advice on building momentum as a new coach. I have set up my systems and curriculum, but the initial client acquisition is moving slowly. Did you rely on inbound content creation or outbound outreach?',
    tags: ['Freelance', 'Client Acquisition', 'Strategy'],
    upvotes: 84,
    comments: 23,
    views: 312,
  },
  {
    id: 'p2',
    category: 'Win',
    title: 'Just reached 1,000 active students in my web design fundamentals cohort!',
    authorName: 'James Wilson',
    authorAvatar: 'https://i.pravatar.cc/150?u=a04258114e29026702d',
    timestamp: '7 hours ago',
    preview: 'It took almost 18 months of consistent iteration, but we finally crossed the 1k student mark. The biggest lever was entirely re-recording module 3 after community feedback. Listen to your cohort.',
    tags: ['Milestone', 'Cohort', 'Course Design'],
    upvotes: 215,
    comments: 42,
    views: 890,
  },
  {
    id: 'p3',
    category: 'Resource',
    title: 'Figma to React Component Handoff Checklist (Notion Template)',
    authorName: 'Elena Rodriguez',
    authorAvatar: 'https://i.pravatar.cc/150?u=a048581f4e29026701d',
    timestamp: '1 day ago',
    preview: 'I was tired of components getting lost in translation between design and engineering. I built this Notion checklist for my team that defines exactly what states, tokens, and props need to be documented before a dev ticket is created.',
    tags: ['Figma', 'System Design', 'React', 'Templates'],
    upvotes: 341,
    comments: 55,
    views: 1450,
  },
  {
    id: 'p4',
    category: 'Discussion',
    title: 'Is Tailwind CSS the end of semantic HTML in large-scale applications?',
    authorName: 'David Kim',
    authorAvatar: 'https://i.pravatar.cc/150?u=a042581f4e29026024d',
    timestamp: '2 days ago',
    preview: 'We are evaluating our frontend stack for a new monolithic migration. The debate internally is fierce. Does the convenience of utility classes outweigh the loss of traditional semantic separation of concerns as the codebase grows over 500k lines?',
    tags: ['Tailwind', 'CSS', 'Architecture', 'Discussion'],
    upvotes: 198,
    comments: 112,
    views: 2200,
  }
];

export const topContributors = [
  { id: 'c1', name: 'Elena Rodriguez', avatar: 'https://i.pravatar.cc/150?u=a048581f4e29026701d', score: 1250, role: 'Top Mentor' },
  { id: 'c2', name: 'James Wilson', avatar: 'https://i.pravatar.cc/150?u=a04258114e29026702d', score: 980, role: 'Level 5 Creator' },
  { id: 'c3', name: 'Sarah Chen', avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704d', score: 840, role: 'Verified' },
];

export const popularResources = [
  { id: 'r1', title: 'Ultimate Cohort Launch Blueprint', type: 'PDF Guide', downloads: 8.2 },
  { id: 'r2', title: 'Member Onboarding Automations', type: 'Zapier Template', downloads: 5.4 },
  { id: 'r3', title: 'Content Production System', type: 'Notion Tracker', downloads: 12.1 },
];

export const recentActivity = [
  { id: 'a1', text: 'replied to a discussion', user: 'Sarah', time: '5m' },
  { id: 'a2', text: 'posted a new resource', user: 'Mike', time: '12m' },
  { id: 'a3', text: 'reached Top Contributor', user: 'Emma', time: '1h' },
  { id: 'a4', text: 'asked a question', user: 'David', time: '2h' },
];
