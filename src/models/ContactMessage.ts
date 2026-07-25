import { Schema, models, model, type Document } from "mongoose";

export interface IContactMessage extends Document {
  name: string;
  email: string;
  phone: string;
  subject?: string;
  message: string;
  status: "new" | "responded";
  createdAt: Date;
}

const ContactMessageSchema = new Schema<IContactMessage>(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    phone: { type: String, required: true, trim: true },
    subject: { type: String, trim: true },
    message: { type: String, required: true },
    status: { type: String, enum: ["new", "responded"], default: "new" },
  },
  { timestamps: true }
);

export const ContactMessage =
  models.ContactMessage || model<IContactMessage>("ContactMessage", ContactMessageSchema);
