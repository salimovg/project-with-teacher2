import { InferSchemaType, Model, Schema, model, models } from "mongoose";

const userModel = new Schema(
  {
    username: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
  type: String,
  required: true,
  unique: true,
  lowercase: true,
  trim: true,
},
    password: {
      type: String,
      required: true,
    },
     otp: {
      type: String,
    },
    otpTime: {
      type: Date,
    },
    isVerified: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

export type UserType = InferSchemaType<typeof userModel>;
export const UserSchema: Model<UserType> =
  models.User || model("User", userModel);