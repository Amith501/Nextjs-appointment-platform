
import mongoose, { Schema, Document } from "mongoose";

export interface IService extends Document {
  providerId: mongoose.Types.ObjectId;
  name: string;
  description?: string;
  priceInPaise: number;
  currency: string;
  durationMinutes: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const serviceSchema = new Schema<IService>(
  {
    providerId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true
    },

    name: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 100
    },

    description: {
      type: String,
      trim: true,
      maxlength: 1000
    },

    priceInPaise: {
      type: Number,
      required: true,
      min: 0,
      validate: {
        validator: Number.isSafeInteger,
        message: "Price must be a safe integer"
      }
    },

    currency: {
      type: String,
      default: "INR",
      uppercase: true,
      enum: ["INR"],
      required: true
    },

    durationMinutes: {
      type: Number,
      required: true,
      min: 5,
      max: 480,
      validate: {
        validator: Number.isInteger,
        message: "Duration must be an integer"
      }
    },

    isActive: {
      type: Boolean,
      default: true
    }
  },
  { timestamps: true }
);

const Service = mongoose.model<IService>(
  "Service",
  serviceSchema
);

export default Service;
