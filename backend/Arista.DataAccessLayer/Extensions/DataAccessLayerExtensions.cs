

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

        var requiredPasswordLength =
            int.TryParse(configuration["Identity:Password:RequiredLength"], out var configuredLength)
                && configuredLength > 0
                ? configuredLength
                : 8;
        var requireNonAlphanumeric =
            !bool.TryParse(configuration["Identity:Password:RequireNonAlphanumeric"], out var configuredRequirement)
                || configuredRequirement;

        services.AddIdentityCore<Usuario>(options =>
        {
            options.User.RequireUniqueEmail = true;
            options.Password.RequiredLength = requiredPasswordLength;
            options.Password.RequireNonAlphanumeric = requireNonAlphanumeric;
            options.Lockout.AllowedForNewUsers = true;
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
