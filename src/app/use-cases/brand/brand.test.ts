
import { describe, it, expect, vi } from "vitest";
import { CreateBrandUC } from "./brand.uc";
import type { BrandRepository } from "@/app/brand/brand.repository";
import type { BrandEntity } from "@/domain/entities/brand.entity";

describe("CreateBrandUC", () => {
  it("should create a brand successfully", async () => {
    const brand = {
      id: "brand-1",
      name: "Nike",
    } as BrandEntity;

    const repo = {
      findByName: vi.fn().mockResolvedValue(null),
      create: vi.fn().mockResolvedValue(brand),
    } as unknown as BrandRepository;

    const useCase = new CreateBrandUC(repo);

    const result = await useCase.execute({
      name: "Nike",
    });

    expect(result).toBe(brand);
    expect(repo.findByName).toHaveBeenCalledWith("Nike");
    expect(repo.create).toHaveBeenCalledWith({
      name: "Nike",
    });
  });

  it("should throw conflict when brand already exists", async () => {
    const existingBrand = {
      id: "brand-1",
      name: "Nike",
    } as BrandEntity;

    const repo = {
      findByName: vi.fn().mockResolvedValue(existingBrand),
      create: vi.fn(),
    } as unknown as BrandRepository;

    const useCase = new CreateBrandUC(repo);

    await expect(
      useCase.execute({ name: "Nike" }),
    ).rejects.toMatchObject({
      statusCode: 409,
    });

    expect(repo.create).not.toHaveBeenCalled();
  });
});
