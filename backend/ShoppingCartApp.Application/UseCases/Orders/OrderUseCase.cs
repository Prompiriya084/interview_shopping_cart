using ShoppingCartApp.Application.Common.Exceptions;
using ShoppingCartApp.Application.Repositories;

namespace ShoppingCartApp.Application.UseCases.Orders;

public class OrderUseCase : IOrderUseCase
{
    private readonly IUnitOfWork _unitOfWork;

    public OrderUseCase(IUnitOfWork unitOfWork)
    {
        _unitOfWork = unitOfWork;
    }

    public async Task<OrderResponseDto> CreateAsync(CreateOrderRequestDto request, CancellationToken cancellationToken = default)
    {
        if (request.Items is null || request.Items.Count == 0)
        {
            throw new ValidationException("Order items must not be empty.");
        }

        var productIds = request.Items.Select(i => i.ProductId).ToList();
        var stocks = (await _unitOfWork.Stocks.GetAllAsync(s => productIds.Contains(s.ProductId)))
            .ToDictionary(s => s.ProductId);

        foreach (var item in request.Items)
        {
            if (!stocks.TryGetValue(item.ProductId, out var stock))
            {
                throw new NotFoundException($"Product with id {item.ProductId} was not found.");
            }

            if (stock.Qty < item.Qty)
            {
                throw new ValidationException($"Insufficient stock for product id {item.ProductId}.");
            }
        }

        await _unitOfWork.BeginTransactionAsync(cancellationToken);
        try
        {
            foreach (var item in request.Items)
            {
                var stock = stocks[item.ProductId];
                stock.Qty -= item.Qty;
                await _unitOfWork.Stocks.UpdateAsync(stock);
            }

            await _unitOfWork.SaveChangesAsync(cancellationToken);
            await _unitOfWork.CommitAsync(cancellationToken);
        }
        catch
        {
            await _unitOfWork.RollbackAsync(cancellationToken);
            throw;
        }

        return new OrderResponseDto { PaymentStatus = "success" };
    }
}
