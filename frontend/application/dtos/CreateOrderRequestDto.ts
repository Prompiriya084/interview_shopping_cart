import { OrderItemDto } from "./OrderItemDto";

export interface CreateOrderRequestDto {
  items: OrderItemDto[];
}
