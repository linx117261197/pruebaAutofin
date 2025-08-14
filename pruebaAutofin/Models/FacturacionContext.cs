namespace pruebaAutofin.Models

{
    using System.Data.Entity;

    public class FacturacionContext : DbContext
    {
        // El nombre del connectionString en Web.config
        public FacturacionContext() : base("name=FacturacionContext")
        {
        }

        public DbSet<Cliente> Clientes { get; set; }
        public DbSet<Producto> Productos { get; set; }
        public DbSet<Factura> Facturas { get; set; }
        public DbSet<DetalleFactura> DetalleFacturas { get; set; }
    }
}