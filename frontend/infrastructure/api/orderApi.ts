import { httpClient } from "../http/httpClient";
import { IOrderRepository } from "../../application/repositories/IOrderRepository";
import { CreateOrderRequestDto } from "../../application/dtos/CreateOrderRequestDto";
import { OrderResponseDto } from "../../application/dtos/OrderResponseDto";

export const orderApi: IOrderRepository = {
  async create(request: CreateOrderRequestDto): Promise<OrderResponseDto> {
    const response = await httpClient.post<OrderResponseDto>("/orders", request);
    return response.data;
  },
};
