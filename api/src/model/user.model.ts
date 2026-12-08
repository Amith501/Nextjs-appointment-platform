import mongoose, {Schema,Document} from "mongoose";

export type UserRole= "customer"| "provider" | "admin"
export interface IUser extends Document{
name:string,
email:string
passwordHash: string
role:UserRole,
isActive:boolean
createdAt:Date
updatedAt:Date

}


const userSchema = new Schema<IUser>(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
      minlength: [2, "Name must contain at least 2 characters"],
      maxlength: [60, "Name cannot exceed 60 characters"]
    },

    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
      maxlength: 254
    },

    passwordHash: {
      type: String,
      required: [true, "Password hash is required"],
      select: false
    },

    role: {
      type: String,
      enum: ["customer", "provider", "admin"],
      default: "customer",
      required: true
    },

    isActive: {
      type: Boolean,
      default: true
    }
  },
  {
    timestamps: true,
    versionKey: false
  }
);

userSchema.index({ role: 1, isActive: 1 });

const User = mongoose.model<IUser>("User", userSchema);

export default User;
