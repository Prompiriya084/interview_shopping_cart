using Microsoft.AspNetCore.Mvc;
using ShoppingCartApp.Application.Common.Dtos;
using ShoppingCartApp.Application.Common.Exceptions;

namespace ShoppingCartApp.API.Controllers;

[ApiController]
public abstract class ApiControllerBase : ControllerBase
{
    protected ObjectResult HandleException(AppException ex)
    {
        return StatusCode(ex.StatusCode, new ErrorResponseDto
        {
            Error = ex.ErrorCode,
            ErrorDescription = ex.Message
        });
    }

    protected ObjectResult HandleException(Exception ex)
    {
        return StatusCode(StatusCodes.Status500InternalServerError, new ErrorResponseDto
        {
            Error = "server_error",
            ErrorDescription = ex.Message
        });
    }
}
