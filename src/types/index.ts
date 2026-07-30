// Types for AI Echo
export interface User {
  id: string;
  email?: string;
  nickname: string;
  name?: string;
  avatar?: string;
  bio?: string;
  level: string;
  createdAt?: string;
  posts?: Post[];
}

export interface ChatMessage {
  role: 'user' | 'ai';
  content: string;
}

export interface Post {
  id: string;
  title: string;
  question: string;
  aiInsight: string;
  userTakeaway: string;
  tags: string[];
  category: string;
  chatHistory?: ChatMessage[];
  imageUrl?: string;
  likesCount: number;
  commentsCount: number;
  collectionsCount: number;
  createdAt: string;
  updatedAt?: string;
  author: User;
  authorId?: string;
  comments?: Comment[];
  _count?: {
    comments: number;
    likes: number;
    collections: number;
  };
}

export interface Comment {
  id: string;
  content: string;
  createdAt: string;
  updatedAt?: string;
  author: User;
  postId: string;
}

export interface JwtPayload {
  userId: string;
  email: string;
}

export interface Pagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface ApiResponse<T> {
  data: T;
  message?: string;
}
