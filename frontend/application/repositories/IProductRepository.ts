import { ProductDto } from "../dtos/ProductDto";
import { CreateProductRequestDto } from "../dtos/CreateProductRequestDto";
import { UpdateProductRequestDto } from "../dtos/UpdateProductRequestDto";

export interface IProductRepository {
  getAll(): Promise<ProductDto[]>;
  getById(id: number): Promise<ProductDto>;
  create(request: CreateProductRequestDto): Promise<ProductDto>;
  update(id: number, request: UpdateProductRequestDto): Promise<ProductDto>;
  remove(id: number): Promise<void>;
}
