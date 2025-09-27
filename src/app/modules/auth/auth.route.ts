import express from "express";
import { authControllers } from "./auth.controller";

const router = express.Router();

router.post("/auth/login/", authControllers.loginUserController);
router.patch(
  "/auth/change-password/:id/",
  authControllers.changeUserPasswordController
);

export const authRoutes = router;
