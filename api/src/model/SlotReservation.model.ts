
import mongoose, { Schema, Document } from "mongoose";

export type ReservationStatus = "held" | "confirmed";

export interface ISlotReservation extends Document {
  appointmentId: mongoose.Types.ObjectId;
  providerId: mongoose.Types.ObjectId;
  slotStart: Date;
  status: ReservationStatus;
  expiresAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const slotReservationSchema = new Schema<ISlotReservation>(
  {
    appointmentId: {
      type: Schema.Types.ObjectId,
      ref: "Appointment",
      required: true
    },

    providerId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    slotStart: {
      type: Date,
      required: true
    },

    status: {
      type: String,
      enum: ["held", "confirmed"],
      default: "held",
      required: true
    },

    expiresAt: {
      type: Date,
      required: function () {
        return this.status === "held";
      }
    }
  },
  { timestamps: true }
);

// Prevent duplicate reservations for the same provider and slot.
slotReservationSchema.index(
  {
    providerId: 1,
    slotStart: 1
  },
  { unique: true }
);

// Automatically remove expired temporary reservations.
slotReservationSchema.index(
  { expiresAt: 1 },
  { expireAfterSeconds: 0 }
);

const SlotReservation = mongoose.model<ISlotReservation>(
  "SlotReservation",
  slotReservationSchema
);

export default SlotReservation;
