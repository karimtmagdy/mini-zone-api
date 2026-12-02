import { Request, Response } from "express";
import { CTErr } from "@/common/lib/catch-error";
import { BrandPresenter } from "@/presentation/presenters/brand.presenter";
import { brandRepo } from "@/infra/repo/brand.repo";
import {
  ArchiveBrandUC,
  CreateBrandUC,
  DeleteBrandUC,
  GetBrandByIdUC,
  ListBrandsUC,
  RestoreBrandUC,
  UpdateBrandStatusUC,
  UpdateBrandUC,
} from "@/app/use-cases/brand/brand.uc";
import {
  CreateBrandInput,
  UpdateBrandInput,
  UpdateBrandStatusEX,
  createBrand,
  updateBrand,
  updateBrandStatus,
} from "@/presentation/validator/brand.v";
import { QueryResult } from "@/types";

export class ProductController {
  constructor(
    private createUC: CreateBrandUC,
    private getByIdUC: GetBrandByIdUC,
    private listUC: ListBrandsUC,
    private updateUC: UpdateBrandUC,
    private deleteUC: DeleteBrandUC,
    private archiveUC: ArchiveBrandUC,
    private restoreUC: RestoreBrandUC,
    private updateStatusUC: UpdateBrandStatusUC,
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
        data: result.data.map(BrandPresenter.toResponse),
      });
    },
  );

  create = CTErr(
    async (req: Request<unknown, unknown, CreateBrandInput>, res: Response) => {
      const validated = createBrand.parse(req.body);
      const result = await this.createUC.execute(validated);
      res.status(201).json({
        status: "success",
        message: "brand has been created",
        data: BrandPresenter.toResponse(result),
      });
    },
  );

  one = CTErr(async (req: Request<{ brandId: string }>, res: Response) => {
    const { brandId } = req.params;
    const result = await this.getByIdUC.execute(brandId);
    res.status(200).json({
      status: "success",
      data: BrandPresenter.toResponse(result),
    });
  });

  update = CTErr(
    async (
      req: Request<{ brandId: string }, unknown, UpdateBrandInput>,
      res: Response,
    ) => {
      const { brandId } = req.params;
      const validated = updateBrand.parse(req.body);
      const result = await this.updateUC.execute({
        id: brandId,
        data: validated,
      });
      res.status(200).json({
        status: "success",
        message: "brand has been updated",
        data: BrandPresenter.toResponse(result),
      });
    },
  );

  archive = CTErr(async (req: Request<{ brandId: string }>, res: Response) => {
    const { brandId } = req.params;
    const result = await this.archiveUC.execute(brandId);
    res.status(200).json({
      status: "success",
      message: "brand has been moved to archived",
      data: BrandPresenter.toResponse(result),
    });
  });

  restore = CTErr(async (req: Request<{ brandId: string }>, res: Response) => {
    const { brandId } = req.params;
    const result = await this.restoreUC.execute(brandId);
    res.status(200).json({
      status: "success",
      message: "brand has been restored (unarchived)",
      data: BrandPresenter.toResponse(result),
    });
  });

  updateStatus = CTErr(
    async (
      req: Request<{ brandId: string }, unknown, UpdateBrandStatusEX>,
      res: Response,
    ) => {
      const { brandId } = req.params;
      const validated = updateBrandStatus.parse(req.body);
      const result = await this.updateStatusUC.execute({
        id: brandId,
        data: validated,
      });
      res.status(200).json({
        status: "success",
        message: `brand status has been updated to ${validated.status}`,
        data: BrandPresenter.toResponse(result),
      });
    },
  );

  remove = CTErr(async (req: Request<{ brandId: string }>, res: Response) => {
    const { brandId } = req.params;
    const result = await this.deleteUC.execute(brandId);
    res.status(200).json({
      status: "success",
      message: "brand has been deleted permanently",
      data: BrandPresenter.toResponse(result),
    });
  });
}

export const ctrlProduct = new ProductController(
  new CreateBrandUC(brandRepo),
  new GetBrandByIdUC(brandRepo),
  new ListBrandsUC(brandRepo),
  new UpdateBrandUC(brandRepo),
  new DeleteBrandUC(brandRepo),
  new ArchiveBrandUC(brandRepo),
  new RestoreBrandUC(brandRepo),
  new UpdateBrandStatusUC(brandRepo),
);
