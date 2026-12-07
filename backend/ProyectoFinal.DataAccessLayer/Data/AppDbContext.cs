using Microsoft.EntityFrameworkCore;

namespace ProyectoFinal.DataAccessLayer.Data;

/// <summary>
/// La sesión con la base de datos. Todavía no tiene tablas: por cada modelo que
/// se guarde, agregá su DbSet (en plural) y creá una migración.
/// </summary>
public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

    // Ejemplo (cuando exista el modelo):
    // public DbSet<Product> Products { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        // Carga todas las clases IEntityTypeConfiguration<T> de la carpeta Configurations.
        modelBuilder.ApplyConfigurationsFromAssembly(typeof(AppDbContext).Assembly);
    }
}
