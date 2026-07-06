import { CreateOrderRequestDto } from "../dtos/CreateOrderRequestDto";
import { OrderResponseDto } from "../dtos/OrderResponseDto";

export interface IOrderRepository {
  create(request: CreateOrderRequestDto): Promise<OrderResponseDto>;
}
