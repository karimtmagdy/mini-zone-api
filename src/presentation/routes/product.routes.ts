import { Router } from "express";
import { ctrlProduct } from "@/presentation/controller/product.controller";

const router = Router();

router.route("/").get(ctrlProduct.all).post(ctrlProduct.create);

router
  .route("/:productId")
  .get(ctrlProduct.one)
  .patch(ctrlProduct.update)
  .delete(ctrlProduct.remove);

router.patch("/restore/:productId", ctrlProduct.restore);
router.patch("/archive/:productId", ctrlProduct.archive);
router.patch("/status/:productId", ctrlProduct.updateStatus);

export default {
  path: "/products",
  router,
};
