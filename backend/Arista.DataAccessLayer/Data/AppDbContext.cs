
using Arista.DataAccessLayer.Models;
using Microsoft.EntityFrameworkCore;

namespace Arista.DataAccessLayer.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

    public DbSet<Contenedor> Contenedores { get; set; }
    public DbSet<ImagenContenedor> ImagenesContenedor { get; set; }
    public DbSet<TipoContenedor> TiposContenedor { get; set; }
    public DbSet<ConfiguracionSitio> ConfiguracionesSitio { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        modelBuilder.ApplyConfigurationsFromAssembly(typeof(AppDbContext).Assembly);
    }
}