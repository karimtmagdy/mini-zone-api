import { Router } from "express";
import { ctrlSubcategory } from "@/presentation/controller/subcategory.controller";

const router = Router();

router.route("/").get(ctrlSubcategory.all).post(ctrlSubcategory.create);

router
  .route("/:subcategoryId")
  .get(ctrlSubcategory.one)
  .patch(ctrlSubcategory.update)
  .delete(ctrlSubcategory.remove);

router.patch("/restore/:subcategoryId", ctrlSubcategory.restore);
router.patch("/archive/:subcategoryId", ctrlSubcategory.archive);
router.patch("/status/:subcategoryId", ctrlSubcategory.updateStatus);

export default {
  path: "/subcategories",
  router,
};
