using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Arista.DataAccessLayer.Data;
using Arista.DataAccessLayer.Repositories;

namespace Arista.DataAccessLayer.Extensions;

public static class DataAccessLayerExtensions
{
    /// <summary>
    /// Registra todo lo de la capa de datos: el DbContext (SQL Server) y, más adelante, los repositorios.
    /// La API solo llama a builder.Services.AddDataAccessLayer(builder.Configuration): no conoce a EF ni a SQL Server.
    /// </summary>
    public static IServiceCollection AddDataAccessLayer(this IServiceCollection services, IConfiguration configuration)
    {
        // El nombre "DefaultConnection" tiene que coincidir con ConnectionStrings__DefaultConnection de los archivos .env.
        services.AddDbContext<AppDbContext>(options =>
            options.UseSqlServer(configuration.GetConnectionString("DefaultConnection")));

        // Repositorios (primero lo más "profundo"):
        // services.AddScoped<IProductRepository, ProductRepository>();
        services.AddScoped<ITipoContenedorRepository, TipoContenedorRepository>();
        return services;
    }
}
