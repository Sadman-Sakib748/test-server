import express from "express";
import { productControllers } from "./product.controller";

const router = express.Router();

router.post("/product/", productControllers.createProductController);

router.get("/product/", productControllers.getAllProductController);

router.get(
  "/product/:productId/",
  productControllers.getSingleProductController
);

router.patch(
  "/product/:productId/",
  productControllers.updateSingleProductController
);

router.delete(
  "/product/:productId/",
  productControllers.deleteSingleProductController
);

router.post(
  "/product/bulk-delete/",
  productControllers.deleteManyProductController
);

export const productRoutes = router;
