using Microsoft.AspNetCore.Mvc;
using ShoppingCartApp.Application.Common.Exceptions;
using ShoppingCartApp.Application.UseCases.Orders;

namespace ShoppingCartApp.API.Controllers;

[Route("api/[controller]")]
public class OrdersController : ApiControllerBase
{
    private readonly IOrderUseCase _orderUseCase;

    public OrdersController(IOrderUseCase orderUseCase)
    {
        _orderUseCase = orderUseCase;
    }

    [HttpPost]
    public async Task<IActionResult> Create([FromBody] CreateOrderRequestDto request, CancellationToken cancellationToken)
    {
        try
        {
            var response = await _orderUseCase.CreateAsync(request, cancellationToken);
            return Ok(response);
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
