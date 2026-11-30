import { Request, Response } from "express";
import { QueryResult } from "@/types";
import { CTErr } from "@/common/lib/catch-error";
import {
  CreateCategoryInput,
  UpdateCategoryInput,
  UpdateCategoryStatusEX,
  createCategory,
  updateCategory,
  updateCategoryStatus,
} from "@/presentation/validator/category.v";
import { CategoryPresenter } from "@/presentation/presenters/category.presenter";
import {
  ArchiveCategoryUC,
  CreateCategoryUC,
  DeleteCategoryUC,
  GetCategoryByIdUC,
  ListCategoriesUC,
  RestoreCategoryUC,
  UpdateCategoryStatusUC,
  UpdateCategoryUC,
} from "@/app/use-cases/category/category.uc";
import { categoryRepo } from "@/infra/repo/category.repo";

export class CategoryController {
  constructor(
    private createUC: CreateCategoryUC,
    private getByIdUC: GetCategoryByIdUC,
    private listUC: ListCategoriesUC,
    private updateUC: UpdateCategoryUC,
    private deleteUC: DeleteCategoryUC,
    private archiveUC: ArchiveCategoryUC,
    private restoreUC: RestoreCategoryUC,
    private updateStatusUC: UpdateCategoryStatusUC,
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
        data: result.data.map(CategoryPresenter.toResponse),
      });
    },
  );

  create = CTErr(
    async (
      req: Request<unknown, unknown, CreateCategoryInput>,
      res: Response,
    ) => {
      const validated = createCategory.parse(req.body);
      const result = await this.createUC.execute(validated);
      res.status(201).json({
        status: "success",
        message: "category has been created",
        data: CategoryPresenter.toResponse(result),
      });
    },
  );

  one = CTErr(async (req: Request<{ categoryId: string }>, res: Response) => {
    const { categoryId } = req.params;
    const result = await this.getByIdUC.execute(categoryId);
    res.status(200).json({
      status: "success",
      data: CategoryPresenter.toResponse(result),
    });
  });

  update = CTErr(
    async (
      req: Request<{ categoryId: string }, unknown, UpdateCategoryInput>,
      res: Response,
    ) => {
      const { categoryId } = req.params;
      const validated = updateCategory.parse(req.body);
      const result = await this.updateUC.execute({
        id: categoryId,
        data: validated,
      });
      res.status(200).json({
        status: "success",
        message: "category has been updated",
        data: CategoryPresenter.toResponse(result),
      });
    },
  );

  archive = CTErr(
    async (req: Request<{ categoryId: string }>, res: Response) => {
      const { categoryId } = req.params;
      const result = await this.archiveUC.execute(categoryId);
      res.status(200).json({
        status: "success",
        message: "category has been moved to archived",
        data: CategoryPresenter.toResponse(result),
      });
    },
  );

  restore = CTErr(
    async (req: Request<{ categoryId: string }>, res: Response) => {
      const { categoryId } = req.params;
      const result = await this.restoreUC.execute(categoryId);
      res.status(200).json({
        status: "success",
        message: "category has been restored (unarchived)",
        data: CategoryPresenter.toResponse(result),
      });
    },
  );

  updateStatus = CTErr(
    async (
      req: Request<{ categoryId: string }, unknown, UpdateCategoryStatusEX>,
      res: Response,
    ) => {
      const { categoryId } = req.params;
      const validated = updateCategoryStatus.parse(req.body);
      const result = await this.updateStatusUC.execute({
        id: categoryId,
        data: validated,
      });
      res.status(200).json({
        status: "success",
        message: `category status has been updated to ${validated.status}`,
        data: CategoryPresenter.toResponse(result),
      });
    },
  );

  remove = CTErr(
    async (req: Request<{ categoryId: string }>, res: Response) => {
      const { categoryId } = req.params;
      const result = await this.deleteUC.execute(categoryId);
      res.status(200).json({
        status: "success",
        message: "category has been deleted permanently",
        data: CategoryPresenter.toResponse(result),
      });
    },
  );
}

export const ctrlCategory = new CategoryController(
  new CreateCategoryUC(categoryRepo),
  new GetCategoryByIdUC(categoryRepo),
  new ListCategoriesUC(categoryRepo),
  new UpdateCategoryUC(categoryRepo),
  new DeleteCategoryUC(categoryRepo),
  new ArchiveCategoryUC(categoryRepo),
  new RestoreCategoryUC(categoryRepo),
  new UpdateCategoryStatusUC(categoryRepo),
);
