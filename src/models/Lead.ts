import mongoose, { Schema, Document } from "mongoose";

export interface ILead extends Document {
  plumberId: mongoose.Types.ObjectId;
  customerName: string;
  customerPhone: string;
  description?: string;
  city?: string;
  createdAt: Date;
}

const LeadSchema = new Schema<ILead>({
  plumberId: { type: Schema.Types.ObjectId, ref: "Plumber", required: true },
  customerName: { type: String, required: true },
  customerPhone: { type: String, required: true },
  description: String,
  city: String,
  createdAt: { type: Date, default: Date.now },
});

export const LeadModel = mongoose.model<ILead>("Lead", LeadSchema);
