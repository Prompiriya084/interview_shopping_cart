namespace ShoppingCartApp.Application.UseCases.Orders;

public interface IOrderUseCase
{
    Task<OrderResponseDto> CreateAsync(CreateOrderRequestDto request, CancellationToken cancellationToken = default);
}
