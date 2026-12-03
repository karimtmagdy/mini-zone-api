import { Request, Response } from "express";
import { QueryResult } from "@/types";
import { CTErr } from "@/common/lib/catch-error";
import {
  CreateProductInput,
  UpdateProductInput,
  UpdateProductStatusEX,
  createProduct,
  updateProduct,
  updateProductStatus,
} from "@/presentation/validator/product.v";
import { ProductPresenter } from "@/presentation/presenters/product.presenter";
import {
  ArchiveProductUC,
  CreateProductUC,
  DeleteProductUC,
  GetProductByIdUC,
  ListProductsUC,
  RestoreProductUC,
  UpdateProductStatusUC,
  UpdateProductUC,
} from "@/app/use-cases/product/product.uc";
import { productRepo } from "@/infra/repo/product.repo";

export class ProductController {
  constructor(
    private createUC: CreateProductUC,
    private getByIdUC: GetProductByIdUC,
    private listUC: ListProductsUC,
    private updateUC: UpdateProductUC,
    private deleteUC: DeleteProductUC,
    private archiveUC: ArchiveProductUC,
    private restoreUC: RestoreProductUC,
    private updateStatusUC: UpdateProductStatusUC,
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
        data: result.data.map(ProductPresenter.toResponse),
      });
    },
  );

  create = CTErr(
    async (req: Request<unknown, unknown, CreateProductInput>, res: Response) => {
      const validated = createProduct.parse(req.body);
      const result = await this.createUC.execute(validated);
      res.status(201).json({
        status: "success",
        message: "product has been created",
        data: ProductPresenter.toResponse(result),
      });
    },
  );

  one = CTErr(async (req: Request<{ productId: string }>, res: Response) => {
    const { productId } = req.params;
    const result = await this.getByIdUC.execute(productId);
    res.status(200).json({
      status: "success",
      data: ProductPresenter.toResponse(result),
    });
  });

  update = CTErr(
    async (
      req: Request<{ productId: string }, unknown, UpdateProductInput>,
      res: Response,
    ) => {
      const { productId } = req.params;
      const validated = updateProduct.parse(req.body);
      const result = await this.updateUC.execute({
        id: productId,
        data: validated,
      });
      res.status(200).json({
        status: "success",
        message: "product has been updated",
        data: ProductPresenter.toResponse(result),
      });
    },
  );

  archive = CTErr(async (req: Request<{ productId: string }>, res: Response) => {
    const { productId } = req.params;
    const result = await this.archiveUC.execute(productId);
    res.status(200).json({
      status: "success",
      message: "product has been moved to archived",
      data: ProductPresenter.toResponse(result),
    });
  });

  restore = CTErr(async (req: Request<{ productId: string }>, res: Response) => {
    const { productId } = req.params;
    const result = await this.restoreUC.execute(productId);
    res.status(200).json({
      status: "success",
      message: "product has been restored (unarchived)",
      data: ProductPresenter.toResponse(result),
    });
  });

  updateStatus = CTErr(
    async (
      req: Request<{ productId: string }, unknown, UpdateProductStatusEX>,
      res: Response,
    ) => {
      const { productId } = req.params;
      const validated = updateProductStatus.parse(req.body);
      const result = await this.updateStatusUC.execute({
        id: productId,
        data: validated,
      });
      res.status(200).json({
        status: "success",
        message: `product status has been updated to ${validated.status}`,
        data: ProductPresenter.toResponse(result),
      });
    },
  );

  remove = CTErr(async (req: Request<{ productId: string }>, res: Response) => {
    const { productId } = req.params;
    const result = await this.deleteUC.execute(productId);
    res.status(200).json({
      status: "success",
      message: "product has been deleted permanently",
      data: ProductPresenter.toResponse(result),
    });
  });
}

export const ctrlProduct = new ProductController(
  new CreateProductUC(productRepo),
  new GetProductByIdUC(productRepo),
  new ListProductsUC(productRepo),
  new UpdateProductUC(productRepo),
  new DeleteProductUC(productRepo),
  new ArchiveProductUC(productRepo),
  new RestoreProductUC(productRepo),
  new UpdateProductStatusUC(productRepo),
);
