namespace ShoppingCartApp.Application.Common.Dtos;

public class ErrorResponseDto
{
    public string Error { get; set; } = string.Empty;
    public string ErrorDescription { get; set; } = string.Empty;
}
