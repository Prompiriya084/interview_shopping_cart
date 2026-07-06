using ShoppingCartApp.Domain.Entities;

namespace ShoppingCartApp.Application.Repositories;

public interface IProductRepository : IRepositoryBase<Product>
{
    Task<IEnumerable<Product>> GetAllWithStockAsync(bool asNoTracking = false);
    Task<Product?> GetByIdWithStockAsync(int id, bool asNoTracking = false);
}
