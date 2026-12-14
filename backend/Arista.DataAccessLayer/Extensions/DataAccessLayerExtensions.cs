

using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Arista.DataAccessLayer.Data;
using Arista.DataAccessLayer.Models;
using Arista.DataAccessLayer.Repositories;

namespace Arista.DataAccessLayer.Extensions;

public static class DataAccessLayerExtensions
{
    public static IServiceCollection AddDataAccessLayer(this IServiceCollection services, IConfiguration configuration)
    {
        services.AddDbContext<AppDbContext>(options =>
            options.UseSqlServer(configuration.GetConnectionString("DefaultConnection")));

        services.AddIdentityCore<Usuario>(options =>
        {
            options.User.RequireUniqueEmail = true;
            options.Password.RequiredLength = 8;
        })
            .AddRoles<IdentityRole>()
            .AddEntityFrameworkStores<AppDbContext>();

        // Repositorios
        services.AddScoped<IContenedorRepository, ContenedorRepository>();
        services.AddScoped<IImagenRepository, ImagenRepository>();
        services.AddScoped<ITipoContenedorRepository, TipoContenedorRepository>();
        services.AddScoped<IConsultaRepository, ConsultaRepository>();
        services.AddScoped<IConfiguracionRepository, ConfiguracionRepository>();
        services.AddScoped<IMovimientoRepository, MovimientoRepository>();

        return services;
    }
}
