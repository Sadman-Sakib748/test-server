import { Router } from "express";

import { authRoutes } from "../modules/auth/auth.route";
import { uploadRoutes } from "../modules/upload/upload.route";
import { userRoutes } from "../modules/user/user.route";
import { categoryRoutes } from "../modules/category/category.route";
import { productRoutes } from "../modules/product/product.route";

const router = Router();

const routes = [
  uploadRoutes,
  userRoutes,
  authRoutes,
  categoryRoutes,
  productRoutes,
];

routes.forEach((route) => {
  router.use(route);
});

export default router;
