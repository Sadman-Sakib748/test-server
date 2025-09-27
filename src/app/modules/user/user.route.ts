import express from "express";
import { userControllers } from "./user.controller";
import { uploadService } from "../upload/upload";

const router = express.Router();

router.post("/auth/user/", userControllers.createUserController);

router.get("/auth/user/", userControllers.getAllUserController);

router.get("/auth/user/:userId/", userControllers.getSingleUserController);

router.patch(
  "/auth/user/:userId/",
  uploadService.single("profileImage"),
  userControllers.updateSingleUserController
);

router.delete(
  "/auth/user/:userId/",
  userControllers.deleteSingleUserController
);

router.post(
  "/auth/user/bulk-delete/",
  userControllers.deleteManyUsersController
);

export const userRoutes = router;
