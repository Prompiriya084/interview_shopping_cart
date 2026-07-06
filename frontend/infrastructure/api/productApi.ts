import { httpClient } from "../http/httpClient";
import { IProductRepository } from "../../application/repositories/IProductRepository";
import { ProductDto } from "../../application/dtos/ProductDto";
import { CreateProductRequestDto } from "../../application/dtos/CreateProductRequestDto";
import { UpdateProductRequestDto } from "../../application/dtos/UpdateProductRequestDto";

export const productApi: IProductRepository = {
  async getAll(): Promise<ProductDto[]> {
    const response = await httpClient.get<ProductDto[]>("/products");
    return response.data;
  },

  async getById(id: number): Promise<ProductDto> {
    const response = await httpClient.get<ProductDto>(`/products/${id}`);
    return response.data;
  },

  async create(request: CreateProductRequestDto): Promise<ProductDto> {
    const response = await httpClient.post<ProductDto>("/products", request);
    return response.data;
  },

  async update(id: number, request: UpdateProductRequestDto): Promise<ProductDto> {
    const response = await httpClient.put<ProductDto>(`/products/${id}`, request);
    return response.data;
  },

  async remove(id: number): Promise<void> {
    await httpClient.delete(`/products/${id}`);
  },
};
