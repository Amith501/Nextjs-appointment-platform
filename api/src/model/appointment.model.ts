
import mongoose, { Schema, Document } from "mongoose";

export type AppointmentStatus =
  | "pending"
  | "confirmed"
  | "cancelled"
  | "completed"
  | "no_show";

export type PaymentStatus =
  | "unpaid"
  | "paid"
  | "refunded";

export type CancelledBy =
  | "customer"
  | "provider"
  | "system";

export interface IServiceSnapshot {
  name: string;
  priceInPaise: number;
  durationMinutes: number;
}

export interface IAppointment extends Document {
  customerId: mongoose.Types.ObjectId;
  providerId: mongoose.Types.ObjectId;
  serviceId: mongoose.Types.ObjectId;
  serviceSnapshot: IServiceSnapshot;
  startAt: Date;
  endAt: Date;
  status: AppointmentStatus;
  paymentStatus: PaymentStatus;
  notes?: string;
  cancelledBy?: CancelledBy;
  cancelReason?: string;
  createdAt: Date;
  updatedAt: Date;
}

const serviceSnapshotSchema = new Schema<IServiceSnapshot>(
  {
    name: {
      type: String,
      required: true
    },

    priceInPaise: {
      type: Number,
      required: true,
      min: 0,
      validate: Number.isSafeInteger
    },

    durationMinutes: {
      type: Number,
      required: true,
      min: 5,
      validate: Number.isInteger
    }
  },
  { _id: false }
);

const appointmentSchema = new Schema<IAppointment>(
  {
    customerId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    providerId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    serviceId: {
      type: Schema.Types.ObjectId,
      ref: "Service",
      required: true
    },

    serviceSnapshot: {
      type: serviceSnapshotSchema,
      required: true
    },

    startAt: {
      type: Date,
      required: true
    },

    endAt: {
      type: Date,
      required: true
    },

    status: {
      type: String,
      enum: [
        "pending",
        "confirmed",
        "cancelled",
        "completed",
        "no_show"
      ],
      default: "pending"
    },

    paymentStatus: {
      type: String,
      enum: ["unpaid", "paid", "refunded"],
      default: "unpaid"
    },

    notes: {
      type: String,
      trim: true,
      maxlength: 1000
    },

    cancelledBy: {
      type: String,
      enum: ["customer", "provider", "system"]
    },

    cancelReason: {
      type: String,
      trim: true,
      maxlength: 300
    }
  },
  { timestamps: true }
);

appointmentSchema.pre("validate", function () {
  if (
    this.startAt &&
    this.endAt &&
    this.startAt >= this.endAt
  ) {
    this.invalidate(
      "endAt",
      "Appointment end must be after start"
    );
  }
});

appointmentSchema.index({
  customerId: 1,
  startAt: -1
});

appointmentSchema.index({
  providerId: 1,
  startAt: -1
});

appointmentSchema.index({
  providerId: 1,
  status: 1,
  startAt: 1
});

const Appointment = mongoose.model<IAppointment>(
  "Appointment",
  appointmentSchema
);

export default Appointment;
