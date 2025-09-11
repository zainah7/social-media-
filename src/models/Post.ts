import mongoose, { Schema, Document } from 'mongoose';

// Interface for TypeScript
export interface IPost extends Document {
  userId: mongoose.Types.ObjectId;
  title: string;
  content: string;
  pictures?: string[];
  createdAt: Date;
  updatedAt: Date;
}

// MongoDB Schema
const PostSchema: Schema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true },
  content: { type: String, required: true },
  pictures: [{ type: String }]  // Array of strings
}, {
  timestamps: true
});

export default mongoose.model<IPost>('Post', PostSchema);