namespace pruebaAutofin.Models
{
    using System.ComponentModel.DataAnnotations;
    using System.ComponentModel.DataAnnotations.Schema;

    [Table("t_productos")]
    public class Producto
    {
        [Key]
        public int IdProducto { get; set; }

        [Required(ErrorMessage = "El nombre del producto es obligatorio.")]
        [StringLength(50)]
        public string Nombre { get; set; }

        [StringLength(50)]
        public string Marca { get; set; }

        [Required(ErrorMessage = "El costo es obligatorio.")]
        [DataType(DataType.Currency)]
        public decimal Costo { get; set; }

        [Required(ErrorMessage = "El precio de venta es obligatorio.")]
        [DataType(DataType.Currency)]
        public decimal PrecioVenta { get; set; }
    }
}