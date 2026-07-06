using Microsoft.AspNetCore.Mvc;
using ShoppingCartApp.Application.Common.Exceptions;
using ShoppingCartApp.Application.UseCases.Products;

namespace ShoppingCartApp.API.Controllers;

[Route("api/[controller]")]
public class ProductsController : ApiControllerBase
{
    private readonly IProductUseCase _productUseCase;

    public ProductsController(IProductUseCase productUseCase)
    {
        _productUseCase = productUseCase;
    }

    [HttpGet]
    public async Task<IActionResult> GetAll(CancellationToken cancellationToken)
    {
        try
        {
            var products = await _productUseCase.GetAllAsync(cancellationToken);
            return Ok(products);
        }
        catch (AppException ex)
        {
            return HandleException(ex);
        }
        catch (Exception ex)
        {
            return HandleException(ex);
        }
    }

    [HttpGet("{id:int}")]
    public async Task<IActionResult> GetById(int id, CancellationToken cancellationToken)
    {
        try
        {
            var product = await _productUseCase.GetByIdAsync(id, cancellationToken);
            return Ok(product);
        }
        catch (AppException ex)
        {
            return HandleException(ex);
        }
        catch (Exception ex)
        {
            return HandleException(ex);
        }
    }

    [HttpPost]
    public async Task<IActionResult> Create([FromBody] CreateProductRequestDto request, CancellationToken cancellationToken)
    {
        try
        {
            var product = await _productUseCase.CreateAsync(request, cancellationToken);
            return CreatedAtAction(nameof(GetById), new { id = product.Id }, product);
        }
        catch (AppException ex)
        {
            return HandleException(ex);
        }
        catch (Exception ex)
        {
            return HandleException(ex);
        }
    }

    [HttpPut("{id:int}")]
    public async Task<IActionResult> Update(int id, [FromBody] UpdateProductRequestDto request, CancellationToken cancellationToken)
    {
        try
        {
            var product = await _productUseCase.UpdateAsync(id, request, cancellationToken);
            return Ok(product);
        }
        catch (AppException ex)
        {
            return HandleException(ex);
        }
        catch (Exception ex)
        {
            return HandleException(ex);
        }
    }

    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Delete(int id, CancellationToken cancellationToken)
    {
        try
        {
            await _productUseCase.DeleteAsync(id, cancellationToken);
            return Ok();
        }
        catch (AppException ex)
        {
            return HandleException(ex);
        }
        catch (Exception ex)
        {
            return HandleException(ex);
        }
    }
}
