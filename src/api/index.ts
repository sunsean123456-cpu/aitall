import api from './client';
import { User, Post, Comment } from '../types';

// Auth API
export const authAPI = {
  register: (data: { email: string; password: string; nickname: string }) =>
    api.post('/auth/register', data).then(res => res.data),

  login: (data: { email: string; password: string }) =>
    api.post('/auth/login', data).then(res => res.data),

  googleLogin: (data: { email: string; name: string; googleId: string }) =>
    api.post('/auth/google', data).then(res => res.data),

  appleLogin: (data: { email: string; name: string; appleId: string }) =>
    api.post('/auth/apple', data).then(res => res.data),

  getCurrentUser: () =>
    api.get('/auth/me').then(res => res.data),
};

// Post API
export const postAPI = {
  getAll: (params?: { category?: string; page?: number; limit?: number }) =>
    api.get('/posts', { params }).then(res => res.data),

  getById: (id: string) =>
    api.get(`/posts/${id}`).then(res => res.data),

  create: (data: Partial<Post>) =>
    api.post('/posts', data).then(res => res.data),

  update: (id: string, data: Partial<Post>) =>
    api.put(`/posts/${id}`, data).then(res => res.data),

  delete: (id: string) =>
    api.delete(`/posts/${id}`).then(res => res.data),

  like: (id: string) =>
    api.post(`/posts/${id}/like`).then(res => res.data),

  collect: (id: string) =>
    api.post(`/posts/${id}/collection`).then(res => res.data),
};

// User API
export const userAPI = {
  getById: (id: string) =>
    api.get(`/users/${id}`).then(res => res.data),

  getUserPosts: (userId: string, params?: { page?: number; limit?: number }) =>
    api.get(`/users/user/${userId}`, { params }).then(res => res.data),

  follow: (id: string) =>
    api.post(`/users/${id}/follow`).then(res => res.data),
};

// Comment API
export const commentAPI = {
  create: (data: { postId: string; content: string }) =>
    api.post('/comments', data).then(res => res.data),

  getByPostId: (postId: string, params?: { page?: number; limit?: number }) =>
    api.get(`/comments/post/${postId}`, { params }).then(res => res.data),

  delete: (id: string) =>
    api.delete(`/comments/${id}`).then(res => res.data),
};

// AI API
export const aiAPI = {
  organize: (data: { chatHistory: Array<{ role: string; content: string }>; originalQuestion?: string }) =>
    api.post('/ai/organize', data).then(res => res.data),
};
