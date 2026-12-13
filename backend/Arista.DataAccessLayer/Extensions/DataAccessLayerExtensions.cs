using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Arista.DataAccessLayer.Data;
using Arista.DataAccessLayer.Repositories;

namespace Arista.DataAccessLayer.Extensions;

public static class DataAccessLayerExtensions
{
    public static IServiceCollection AddDataAccessLayer(this IServiceCollection services, IConfiguration configuration)
    {
        services.AddDbContext<AppDbContext>(options =>
            options.UseSqlServer(configuration.GetConnectionString("DefaultConnection")));

        // Repositorios
        services.AddScoped<IContenedorRepository, ContenedorRepository>();
        services.AddScoped<IImagenRepository, ImagenRepository>();
        services.AddScoped<ITipoContenedorRepository, TipoContenedorRepository>();
        services.AddScoped<IConfiguracionRepository, ConfiguracionRepository>();
        return services;
    }
}