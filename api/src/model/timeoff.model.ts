
import mongoose, { Schema, Document } from "mongoose";

export interface IAvailability extends Document {
  providerId: mongoose.Types.ObjectId;
  dayOfWeek: number;
  startTime: string;
  endTime: string;
  isAvailable: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const availabilitySchema = new Schema<IAvailability>(
  {
    providerId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    dayOfWeek: {
      type: Number,
      required: true,
      min: 0,
      max: 6,
      validate: Number.isInteger
    },

    startTime: {
      type: String,
      required: true,
      match: /^([01]\d|2[0-3]):[0-5]\d$/
    },

    endTime: {
      type: String,
      required: true,
      match: /^([01]\d|2[0-3]):[0-5]\d$/
    },

    isAvailable: {
      type: Boolean,
      default: true
    }
  },
  { timestamps: true }
);

availabilitySchema.pre("validate", function () {
  if (
    this.startTime &&
    this.endTime &&
    this.startTime >= this.endTime
  ) {
    this.invalidate(
      "endTime",
      "End time must be after start time"
    );
  }
});

availabilitySchema.index(
  {
    providerId: 1,
    dayOfWeek: 1,
    startTime: 1
  },
  { unique: true }
);

const Availability = mongoose.model<IAvailability>(
  "Availability",
  availabilitySchema
);

export default Availability;
