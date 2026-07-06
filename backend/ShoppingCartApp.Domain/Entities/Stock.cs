using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace ShoppingCartApp.Domain.Entities;

[Table("stocks")]
public class Stock
{
    [Key]
    [ForeignKey(nameof(Product))]
    [Column("product_id")]
    public int ProductId { get; set; }

    [Required]
    [Column("qty")]
    public int Qty { get; set; }

    public Product? Product { get; set; }
}
