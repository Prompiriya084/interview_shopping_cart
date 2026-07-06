namespace ShoppingCartApp.Application.UseCases.Products;

public class CreateProductRequestDto
{
    public string Name { get; set; } = string.Empty;
    public decimal Price { get; set; }
    public int Qty { get; set; }
}
