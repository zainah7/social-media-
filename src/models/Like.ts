import mongoose, { Schema, Document } from 'mongoose';

// Post Like Interface
export interface IPostLike extends Document {
  postId: mongoose.Types.ObjectId;
  userId: mongoose.Types.ObjectId;
  createdAt: Date;
}

// Comment Like Interface
export interface ICommentLike extends Document {
  commentId: mongoose.Types.ObjectId;
  userId: mongoose.Types.ObjectId;
  createdAt: Date;
}

// Post Like Schema
const PostLikeSchema: Schema = new Schema({
  postId: { type: Schema.Types.ObjectId, ref: 'Post', required: true },
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true }
}, {
  timestamps: { createdAt: true, updatedAt: false }  // Only createdAt
});

// Comment Like Schema
const CommentLikeSchema: Schema = new Schema({
  commentId: { type: Schema.Types.ObjectId, ref: 'Comment', required: true },
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true }
}, {
  timestamps: { createdAt: true, updatedAt: false }
});

export const PostLike = mongoose.model<IPostLike>('PostLike', PostLikeSchema);
export const CommentLike = mongoose.model<ICommentLike>('CommentLike', CommentLikeSchema);