namespace ShoppingCartApp.Application.UseCases.Orders;

public class CreateOrderRequestDto
{
    public List<OrderItemDto> Items { get; set; } = new();
}
