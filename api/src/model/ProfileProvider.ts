
import mongoose, { Schema, Document } from "mongoose";

export interface ILocation {
  type: "Point";
  coordinates: [number, number]; // longitude, latitude
}

export interface IProviderProfile extends Document {
  userId: mongoose.Types.ObjectId;
  businessName: string;
  slug: string;
  description?: string;
  phone?: string;
  image?: string;
  address?: string;
  location?: ILocation;
  timezone: string;
  slotIntervalMinutes: number;
  isPublished: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const locationSchema = new Schema<ILocation>(
  {
    type: {
      type: String,
      enum: ["Point"],
      required: true
    },
    coordinates: {
      type: [Number],
      required: true,
      validate: {
        validator: (value: number[]) =>
          value.length === 2 &&
          value[0] >= -180 &&
          value[0] <= 180 &&
          value[1] >= -90 &&
          value[1] <= 90,
        message: "Invalid longitude/latitude coordinates"
      }
    }
  },
  { _id: false }
);

const providerProfileSchema = new Schema<IProviderProfile>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true
    },

    businessName: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 100
    },

    slug: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
      unique: true,
      match: /^[a-z0-9]+(?:-[a-z0-9]+)*$/
    },

    description: {
      type: String,
      trim: true,
      maxlength: 1000
    },

    phone: {
      type: String,
      trim: true,
      maxlength: 20
    },

    image: {
      type: String,
      trim: true
    },

    address: {
      type: String,
      trim: true,
      maxlength: 300
    },

    location: {
      type: locationSchema,
      required: false
    },

    timezone: {
      type: String,
      required: true,
      default: "Asia/Kolkata",
      validate: {
        validator: (value: string) => {
          try {
            new Intl.DateTimeFormat("en-US", {
              timeZone: value
            });
            return true;
          } catch {
            return false;
          }
        },
        message: "Invalid IANA timezone"
      }
    },

    slotIntervalMinutes: {
      type: Number,
      required: true,
      default: 30,
      min: 5,
      max: 120,
      validate: {
        validator: Number.isInteger,
        message: "Slot interval must be an integer"
      }
    },

    isPublished: {
      type: Boolean,
      default: false
    }
  },
  { timestamps: true }
);

providerProfileSchema.index({ location: "2dsphere" });

const ProviderProfile = mongoose.model<IProviderProfile>(
  "ProviderProfile",
  providerProfileSchema
);

export default ProviderProfile;
