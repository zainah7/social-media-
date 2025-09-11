import mongoose, { Schema, Document } from 'mongoose';

// Interface for TypeScript
export interface IUser extends Document {
  firstname: string;
  lastname: string;
  email: string;
  avatar?: string;
  address?: {
    houseNumber?: string;
    streetAddress?: string;
    city?: string;
    state?: string;
  };
  createdAt: Date;
  updatedAt: Date;
}

// MongoDB Schema
const UserSchema: Schema = new Schema({
  firstname: { type: String, required: true },
  lastname: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  avatar: { type: String },
  address: {
    houseNumber: { type: String },
    streetAddress: { type: String },
    city: { type: String },
    state: { type: String }
  }
}, {
  timestamps: true  
});

export default mongoose.model<IUser>('User', UserSchema);