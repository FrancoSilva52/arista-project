using Microsoft.EntityFrameworkCore;
using Arista.DataAccessLayer.Models;

namespace Arista.DataAccessLayer.Data;

/// <summary>
/// La sesión con la base de datos. Por cada modelo que se guarde,
/// agregamos su DbSet y creamos una migración.
/// </summary>
public class AppDbContext : DbContext
{
    // Constructor: recibe las opciones de configuración de la base de datos.
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
    {
    }

    // Representa el conjunto de tipos de contenedor que podemos consultar y administrar.
    public DbSet<TipoContenedor> TiposContenedor { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        // Carga automáticamente las configuraciones de la carpeta Configurations.
        modelBuilder.ApplyConfigurationsFromAssembly(typeof(AppDbContext).Assembly);
    }
}