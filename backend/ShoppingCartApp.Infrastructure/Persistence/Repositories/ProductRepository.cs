using Microsoft.EntityFrameworkCore;
using ShoppingCartApp.Application.Repositories;
using ShoppingCartApp.Domain.Entities;

namespace ShoppingCartApp.Infrastructure.Persistence.Repositories;

public class ProductRepository : RepositoryBase<Product>, IProductRepository
{
    public ProductRepository(ShoppingCartDbContext dbContext) : base(dbContext)
    {
    }

    public async Task<IEnumerable<Product>> GetAllWithStockAsync(bool asNoTracking = false)
    {
        var query = asNoTracking ? DbSet.AsNoTracking() : DbSet;
        return await query.Include(p => p.Stock).ToListAsync();
    }

    public async Task<Product?> GetByIdWithStockAsync(int id, bool asNoTracking = false)
    {
        var query = asNoTracking ? DbSet.AsNoTracking() : DbSet;
        return await query.Include(p => p.Stock).FirstOrDefaultAsync(p => p.Id == id);
    }
}
