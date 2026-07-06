using Microsoft.EntityFrameworkCore.Storage;
using ShoppingCartApp.Application.Repositories;
using ShoppingCartApp.Infrastructure.Persistence.Repositories;

namespace ShoppingCartApp.Infrastructure.Persistence;

public class UnitOfWork : IUnitOfWork
{
    private readonly ShoppingCartDbContext _dbContext;
    private IDbContextTransaction? _transaction;

    public UnitOfWork(ShoppingCartDbContext dbContext)
    {
        _dbContext = dbContext;
        Products = new ProductRepository(dbContext);
        Stocks = new StockRepository(dbContext);
    }

    public IProductRepository Products { get; }
    public IStockRepository Stocks { get; }

    public Task<int> SaveChangesAsync(CancellationToken cancellationToken = default)
        => _dbContext.SaveChangesAsync(cancellationToken);

    public async Task BeginTransactionAsync(CancellationToken cancellationToken = default)
    {
        _transaction = await _dbContext.Database.BeginTransactionAsync(cancellationToken);
    }

    public async Task CommitAsync(CancellationToken cancellationToken = default)
    {
        if (_transaction is null)
        {
            return;
        }

        await _transaction.CommitAsync(cancellationToken);
        await _transaction.DisposeAsync();
        _transaction = null;
    }

    public async Task RollbackAsync(CancellationToken cancellationToken = default)
    {
        if (_transaction is null)
        {
            return;
        }

        await _transaction.RollbackAsync(cancellationToken);
        await _transaction.DisposeAsync();
        _transaction = null;
    }
}
