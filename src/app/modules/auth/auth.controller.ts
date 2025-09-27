import { NextFunction, Request, Response } from "express";
import { authServices } from "./auth.service";

const loginUserController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const userData = req.body;
    const result = await authServices.loginUserService(userData);
    res.status(200).json({
      success: true,
      message: "Login successful",
      data: result,
    });
  } catch (error: any) {
    next(error);
  }
};

const changeUserPasswordController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const userId = req.params.id;
    const userData = req.body;
    const result = await authServices.changeUserPasswordService(
      userId,
      userData
    );
    res.status(200).json({
      success: true,
      message: "Password changed successfully",
      data: result,
    });
  } catch (error: any) {
    next(error);
  }
};

export const authControllers = {
  loginUserController,
  changeUserPasswordController,
};
