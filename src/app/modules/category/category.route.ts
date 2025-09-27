import express from "express";
import { categoryControllers } from "./category.controller";

const router = express.Router();

router.post("/category/", categoryControllers.createCategoryController);

router.get("/category/", categoryControllers.getAllCategoryController);

router.get(
  "/category/:categoryId/",
  categoryControllers.getSingleCategoryController
);

router.patch(
  "/category/:categoryId/",
  categoryControllers.updateSingleCategoryController
);

router.delete(
  "/category/:categoryId/",
  categoryControllers.deleteSingleCategoryController
);

router.post(
  "/category/bulk-delete/",
  categoryControllers.deleteManyCategoryController
);

export const categoryRoutes = router;
