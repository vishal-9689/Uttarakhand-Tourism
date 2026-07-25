import { Schema, models, model, type Document, type Types } from "mongoose";

export type BookingType = "package" | "chardham" | "cab";
export type BookingStatus = "pending" | "confirmed" | "cancelled" | "completed";

export interface IBooking extends Document {
  user: Types.ObjectId;
  type: BookingType;

  // Package / Char Dham bookings
  packageSlug?: string;
  packageName?: string;

  // Cab bookings
  vehicleSlug?: string;
  vehicleName?: string;
  pickupLocation?: string;
  dropLocation?: string;

  // Shared trip details
  startDate: Date;
  endDate?: Date;
  travelers: number;
  contactName: string;
  contactPhone: string;
  contactEmail: string;
  notes?: string;

  status: BookingStatus;
  createdAt: Date;
}

const BookingSchema = new Schema<IBooking>(
  {
    user: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    type: { type: String, enum: ["package", "chardham", "cab"], required: true },

    packageSlug: { type: String },
    packageName: { type: String },

    vehicleSlug: { type: String },
    vehicleName: { type: String },
    pickupLocation: { type: String },
    dropLocation: { type: String },

    startDate: { type: Date, required: true },
    endDate: { type: Date },
    travelers: { type: Number, required: true, min: 1 },
    contactName: { type: String, required: true },
    contactPhone: { type: String, required: true },
    contactEmail: { type: String, required: true },
    notes: { type: String },

    status: {
      type: String,
      enum: ["pending", "confirmed", "cancelled", "completed"],
      default: "pending",
    },
  },
  { timestamps: true }
);

export const Booking = models.Booking || model<IBooking>("Booking", BookingSchema);
