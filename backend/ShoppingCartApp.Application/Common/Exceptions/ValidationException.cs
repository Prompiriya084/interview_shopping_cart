namespace ShoppingCartApp.Application.Common.Exceptions;

public class ValidationException : AppException
{
    public ValidationException(string message, string errorCode = "validation_error")
        : base(message, errorCode, statusCode: 400)
    {
    }
}
