import mongoose, { Schema, Document } from 'mongoose';

// Interface for TypeScript
export interface IComment extends Document {
  postId: mongoose.Types.ObjectId;
  userId: mongoose.Types.ObjectId;
  comment: string;
  createdAt: Date;
  updatedAt: Date;
}

// MongoDB Schema
const CommentSchema: Schema = new Schema({
  postId: { type: Schema.Types.ObjectId, ref: 'Post', required: true },
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  comment: { type: String, required: true }
}, {
  timestamps: true
});

export default mongoose.model<IComment>('Comment', CommentSchema);