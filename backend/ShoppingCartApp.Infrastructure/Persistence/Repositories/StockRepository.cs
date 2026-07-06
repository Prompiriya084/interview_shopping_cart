using ShoppingCartApp.Application.Repositories;
using ShoppingCartApp.Domain.Entities;

namespace ShoppingCartApp.Infrastructure.Persistence.Repositories;

public class StockRepository : RepositoryBase<Stock>, IStockRepository
{
    public StockRepository(ShoppingCartDbContext dbContext) : base(dbContext)
    {
    }
}
