import jwt from "jsonwebtoken";
import config from "../../config";
import { compareHashPassword, hashPassword } from "../../utils/passwordUtils";
import { userModel } from "../user/user.model";
import mongoose from "mongoose";

const loginUserService = async (userData: any) => {
  const query = {
    $or: [{ number: userData.id }, { email: userData.id }],
  };

  const user = await userModel
    .findOne(query)
    .populate("name")
    .select(
      "_id name email role number password defaultPassword status otp otpGeneratedAt"
    );

  if (!user) {
    throw new Error("User not found!");
  }

  if (!user.status) {
    throw new Error("Your account is inactive. Please contact support.");
  }

  if (userData.password) {
    const isPasswordCorrect = await compareHashPassword(
      userData.password,
      user.password
    );

    if (!isPasswordCorrect) {
      throw new Error(
        "Wrong password! Please try again with a valid password!"
      );
    }
  } else {
    throw new Error(
      "Either password, default password, or OTP is required for login."
    );
  }

  const expirationTime = Math.floor(Date.now() / 1000 + 7 * 24 * 60 * 60);

  const jwtPayload = {
    userId: user._id,
    email: user.email,
    role: user.role,
    exp: expirationTime,
  };

  const token = jwt.sign(jwtPayload, config.jwt_access_secret as string);

  return {
    user: {
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
    token,
  };
};

const changeUserPasswordService = async (
  userId: string,
  userData: { currentPassword: string; newPassword: string }
) => {
  const user = await userModel
    .findById(userId)
    .select("password previousPasswords");

  if (!user) {
    throw new Error("User not found!");
  }

  const matchPassword = await compareHashPassword(
    userData.currentPassword,
    user.password
  );
  if (!matchPassword) {
    throw new Error("Incorrect current password! Please try again.");
  }

  const session = await mongoose.startSession();
  try {
    session.startTransaction();

    const isSameAsCurrent = await compareHashPassword(
      userData.newPassword,
      user.password
    );
    if (isSameAsCurrent) {
      throw new Error(
        "New password must be different from the current password."
      );
    }

    const previousPasswords = user.previousPasswords || [];
    for (const previousPasswordObj of previousPasswords) {
      const isSameAsPrevious = await compareHashPassword(
        userData.newPassword,
        previousPasswordObj.password
      );
      if (isSameAsPrevious) {
        throw new Error(
          "New password must not match any of the last two used passwords."
        );
      }
    }

    const hashedPassword = await hashPassword(userData.newPassword);

    if (previousPasswords.length >= 2) {
      await userModel.findByIdAndUpdate(
        userId,
        {
          $pull: {
            previousPasswords: { password: previousPasswords[0].password },
          },
        },
        { session }
      );
    }
    await userModel.findByIdAndUpdate(
      userId,
      {
        password: hashedPassword,
        $push: {
          previousPasswords: {
            password: hashedPassword,
            createdAt: new Date(),
          },
        },
      },
      { session }
    );

    await session.commitTransaction();
    await session.endSession();

    return await userModel.findById(userId);
  } catch (error: any) {
    await session.abortTransaction();
    await session.endSession();
    throw new Error("Failed to change password. " + error.message);
  }
};

export const authServices = {
  loginUserService,
  changeUserPasswordService,
};
