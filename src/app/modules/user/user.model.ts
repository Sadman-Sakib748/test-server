import { Schema, model } from "mongoose";
import { IUser } from "./user.interface";

const previousPasswordSchema = new Schema({
  password: {
    type: String,
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const userSchema = new Schema<IUser>(
  {
    email: {
      type: String,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: true,
    },
    name: {
      type: String,
      trim: true,
      default: "User",
    },
    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
    },
    profileImage: {
      type: String,
    },
    address: {
      type: String,
    },
    number: {
      type: String,
    },
    previousPasswords: [previousPasswordSchema],
    status: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

export const userModel = model<IUser>("user", userSchema);
