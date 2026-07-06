using ShoppingCartApp.Application.Common.Exceptions;
using ShoppingCartApp.Application.Repositories;
using ShoppingCartApp.Domain.Entities;

namespace ShoppingCartApp.Application.UseCases.Products;

public class ProductUseCase : IProductUseCase
{
    private readonly IUnitOfWork _unitOfWork;

    public ProductUseCase(IUnitOfWork unitOfWork)
    {
        _unitOfWork = unitOfWork;
    }

    public async Task<IEnumerable<ProductDto>> GetAllAsync(CancellationToken cancellationToken = default)
    {
        var products = await _unitOfWork.Products.GetAllWithStockAsync(asNoTracking: true);

        return products.Select(ToDto);
    }

    public async Task<ProductDto> GetByIdAsync(int id, CancellationToken cancellationToken = default)
    {
        var product = await _unitOfWork.Products.GetByIdWithStockAsync(id, asNoTracking: true);

        if (product is null)
        {
            throw new NotFoundException($"Product with id {id} was not found.");
        }

        return ToDto(product);
    }

    public async Task<ProductDto> CreateAsync(CreateProductRequestDto request, CancellationToken cancellationToken = default)
    {
        var product = new Product
        {
            Name = request.Name,
            Price = request.Price
        };

        await _unitOfWork.BeginTransactionAsync(cancellationToken);
        try
        {
            await _unitOfWork.Products.AddAsync(product);
            await _unitOfWork.SaveChangesAsync(cancellationToken);

            var stock = new Stock
            {
                ProductId = product.Id,
                Qty = request.Qty
            };
            await _unitOfWork.Stocks.AddAsync(stock);
            await _unitOfWork.SaveChangesAsync(cancellationToken);

            await _unitOfWork.CommitAsync(cancellationToken);

            return new ProductDto
            {
                Id = product.Id,
                Name = product.Name,
                Price = product.Price,
                Qty = stock.Qty
            };
        }
        catch
        {
            await _unitOfWork.RollbackAsync(cancellationToken);
            throw;
        }
    }

    public async Task<ProductDto> UpdateAsync(int id, UpdateProductRequestDto request, CancellationToken cancellationToken = default)
    {
        var product = await _unitOfWork.Products.GetByIdWithStockAsync(id);

        if (product is null)
        {
            throw new NotFoundException($"Product with id {id} was not found.");
        }

        product.Name = request.Name;
        product.Price = request.Price;

        await _unitOfWork.Products.UpdateAsync(product);

        if (product.Stock is not null)
        {
            product.Stock.Qty = request.Qty;
            await _unitOfWork.Stocks.UpdateAsync(product.Stock);
        }

        await _unitOfWork.SaveChangesAsync(cancellationToken);

        return ToDto(product);
    }

    public async Task DeleteAsync(int id, CancellationToken cancellationToken = default)
    {
        var product = await _unitOfWork.Products.GetByIdWithStockAsync(id);
        
        if (product is null)
        {
            throw new NotFoundException($"Product with id {id} was not found.");
        }
        // if (product.Stock != null)
        // {
        //     await _unitOfWork.Stocks.DeleteAsync(product.Stock);
        // }

        await _unitOfWork.Products.DeleteAsync(product);
        await _unitOfWork.SaveChangesAsync(cancellationToken);
    }

    private static ProductDto ToDto(Product p) => new()
    {
        Id = p.Id,
        Name = p.Name,
        Price = p.Price,
        Qty = p.Stock?.Qty ?? 0
    };
}
