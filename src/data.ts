// Interfaces
export interface Address {
  houseNumber?: string;
  streetAddress?: string;
  city?: string;
  state?: string;
}

export interface User {
  id: number;
  firstname: string;
  lastname: string;
  email: string;
  avatar?: string;
  address?: Address;
  createdAt: string;
  updatedAt: string;
}

export interface Post {
  id: number;
  userId: number;
  title: string;
  content: string;
  pictures?: string[];
  createdAt: string;
  updatedAt: string;
}

export interface Comment {
  id: number;
  postId: number;
  userId: number;
  comment: string;
  createdAt: string;
  updatedAt: string;
}

export interface PostLike {
  id: number;
  postId: number;
  userId: number;
  createdAt: string;
}

export interface CommentLike {
  id: number;
  commentId: number;
  userId: number;
  createdAt: string;
}

export let users: User[] = [];
export let posts: Post[] = [];
export let comments: Comment[] = [];
export let postLikes: PostLike[] = [];
export let commentLikes: CommentLike[] = [];

export var userId = 1;
export var postId = 1;
export var commentId = 1;
let likeId = 1;

export function generateLikeId() {
  return likeId++;
}

export const now = () => new Date().toISOString();
