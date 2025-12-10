import mongoose, { Schema, Document } from "mongoose";

export interface IPlumber extends Document {
  name: string;
  city: string;
  distanceMinutes?: number;
  is24h: boolean;
  visitPrice?: number;
  services: string[];
  rating?: number;
  jobsCount?: number;
  imageUrl?: string;
  phone: string;
}

const PlumberSchema = new Schema<IPlumber>({
  name: { type: String, required: true },
  city: { type: String, required: true },
  distanceMinutes: Number,
  is24h: { type: Boolean, default: false },
  visitPrice: Number,
  services: { type: [String], default: [] },
  rating: { type: Number, default: 0 },
  jobsCount: { type: Number, default: 0 },
  imageUrl: String,
  phone: { type: String, required: true },
});

export const PlumberModel = mongoose.model<IPlumber>("Plumber", PlumberSchema);
