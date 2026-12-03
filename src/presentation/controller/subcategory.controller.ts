import { Request, Response } from "express";
import { QueryResult } from "@/types";
import { CTErr } from "@/common/lib/catch-error";
import {
  CreateSubCategoryInput,
  UpdateSubCategoryInput,
  UpdateSubCategoryStatusEX,
  createSubCategory,
  updateSubCategory,
  updateSubCategoryStatus,
} from "@/presentation/validator/subcategory.v";
import { CategoryPresenter as SubcategoryPresenter } from "@/presentation/presenters/subcategory.presenter";
import {
  ArchiveSubCategoryUC,
  CreateSubCategoryUC,
  DeleteSubCategoryUC,
  GetSubCategoryByIdUC,
  ListSubCategoriesUC,
  RestoreSubCategoryUC,
  UpdateSubCategoryStatusUC,
  UpdateSubCategoryUC,
} from "@/app/use-cases/subcategory/subcategory.uc";
import { subcategoryRepo } from "@/infra/repo/subcategory.repo";

export class SubcategoryController {
  constructor(
    private createUC: CreateSubCategoryUC,
    private getByIdUC: GetSubCategoryByIdUC,
    private listUC: ListSubCategoriesUC,
    private updateUC: UpdateSubCategoryUC,
    private deleteUC: DeleteSubCategoryUC,
    private archiveUC: ArchiveSubCategoryUC,
    private restoreUC: RestoreSubCategoryUC,
    private updateStatusUC: UpdateSubCategoryStatusUC,
  ) {}

  all = CTErr(
    async (
      req: Request<unknown, unknown, unknown, Partial<QueryResult>>,
      res: Response,
    ) => {
      const result = await this.listUC.execute(req.query);
      res.status(200).json({
        status: "success",
        meta: result.meta,
        data: result.data.map(SubcategoryPresenter.toResponse),
      });
    },
  );

  create = CTErr(
    async (
      req: Request<unknown, unknown, CreateSubCategoryInput>,
      res: Response,
    ) => {
      const validated = createSubCategory.parse(req.body);
      const result = await this.createUC.execute(validated);
      res.status(201).json({
        status: "success",
        message: "sub category has been created",
        data: SubcategoryPresenter.toResponse(result),
      });
    },
  );

  one = CTErr(
    async (req: Request<{ subcategoryId: string }>, res: Response) => {
      const { subcategoryId } = req.params;
      const result = await this.getByIdUC.execute(subcategoryId);
      res.status(200).json({
        status: "success",
        data: SubcategoryPresenter.toResponse(result),
      });
    },
  );

  update = CTErr(
    async (
      req: Request<{ subcategoryId: string }, unknown, UpdateSubCategoryInput>,
      res: Response,
    ) => {
      const { subcategoryId } = req.params;
      const validated = updateSubCategory.parse(req.body);
      const result = await this.updateUC.execute({
        id: subcategoryId,
        data: validated,
      });
      res.status(200).json({
        status: "success",
        message: "sub category has been updated",
        data: SubcategoryPresenter.toResponse(result),
      });
    },
  );

  archive = CTErr(
    async (req: Request<{ subcategoryId: string }>, res: Response) => {
      const { subcategoryId } = req.params;
      const result = await this.archiveUC.execute(subcategoryId);
      res.status(200).json({
        status: "success",
        message: "sub category has been moved to archived",
        data: SubcategoryPresenter.toResponse(result),
      });
    },
  );

  restore = CTErr(
    async (req: Request<{ subcategoryId: string }>, res: Response) => {
      const { subcategoryId } = req.params;
      const result = await this.restoreUC.execute(subcategoryId);
      res.status(200).json({
        status: "success",
        message: "sub category has been restored (unarchived)",
        data: SubcategoryPresenter.toResponse(result),
      });
    },
  );

  updateStatus = CTErr(
    async (
      req: Request<{ subcategoryId: string }, unknown, UpdateSubCategoryStatusEX>,
      res: Response,
    ) => {
      const { subcategoryId } = req.params;
      const validated = updateSubCategoryStatus.parse(req.body);
      const result = await this.updateStatusUC.execute({
        id: subcategoryId,
        data: validated,
      });
      res.status(200).json({
        status: "success",
        message: `sub category status has been updated to ${validated.status}`,
        data: SubcategoryPresenter.toResponse(result),
      });
    },
  );

  remove = CTErr(
    async (req: Request<{ subcategoryId: string }>, res: Response) => {
      const { subcategoryId } = req.params;
      const result = await this.deleteUC.execute(subcategoryId);
      res.status(200).json({
        status: "success",
        message: "sub category has been deleted permanently",
        data: SubcategoryPresenter.toResponse(result),
      });
    },
  );
}

export const ctrlSubcategory = new SubcategoryController(
  new CreateSubCategoryUC(subcategoryRepo),
  new GetSubCategoryByIdUC(subcategoryRepo),
  new ListSubCategoriesUC(subcategoryRepo),
  new UpdateSubCategoryUC(subcategoryRepo),
  new DeleteSubCategoryUC(subcategoryRepo),
  new ArchiveSubCategoryUC(subcategoryRepo),
  new RestoreSubCategoryUC(subcategoryRepo),
  new UpdateSubCategoryStatusUC(subcategoryRepo),
);
