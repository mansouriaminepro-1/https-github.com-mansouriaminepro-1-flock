export interface User {
  id: string;
  name: string;
  avatar: string;
  role: 'admin' | 'moderator' | 'member';
  online?: boolean;
}

export interface Post {
  id: string;
  author: User;
  title: string;
  content: string;
  category: string;
  createdAt: string;
  likes: number;
  comments: number;
  isPinned?: boolean;
}

export interface Event {
  id: string;
  title: string;
  date: string;
  attendees: number;
}
