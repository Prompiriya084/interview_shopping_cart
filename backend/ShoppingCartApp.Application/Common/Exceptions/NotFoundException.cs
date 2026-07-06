namespace ShoppingCartApp.Application.Common.Exceptions;

public class NotFoundException : AppException
{
    public NotFoundException(string message, string errorCode = "data_source_not_found")
        : base(message, errorCode, statusCode: 404)
    {
    }
}
