
using Arista.DataAccessLayer.Models;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;

namespace Arista.DataAccessLayer.Data;

public class AppDbContext : IdentityDbContext<Usuario>
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

    public DbSet<Contenedor> Contenedores { get; set; }
    public DbSet<ImagenContenedor> ImagenesContenedor { get; set; }
    public DbSet<TipoContenedor> TiposContenedor { get; set; }
    public DbSet<Consulta> Consultas { get; set; }
    public DbSet<ConfiguracionSitio> ConfiguracionesSitio { get; set; }
    public DbSet<MovimientoContenedor> MovimientosContenedor { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);
        modelBuilder.ApplyConfigurationsFromAssembly(typeof(AppDbContext).Assembly);
    }
}
