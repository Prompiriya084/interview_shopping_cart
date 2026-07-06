namespace ShoppingCartApp.Application.Repositories;

public interface IUnitOfWork
{
    IProductRepository Products { get; }
    IStockRepository Stocks { get; }

    Task<int> SaveChangesAsync(CancellationToken cancellationToken = default);
    Task BeginTransactionAsync(CancellationToken cancellationToken = default);
    Task CommitAsync(CancellationToken cancellationToken = default);
    Task RollbackAsync(CancellationToken cancellationToken = default);
}
