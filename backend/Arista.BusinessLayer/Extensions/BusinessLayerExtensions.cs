using Microsoft.Extensions.DependencyInjection;
using Arista.BusinessLayer.Services;

namespace Arista.BusinessLayer.Extensions;

public static class BusinessLayerExtensions
{
    public static IServiceCollection AddBusinessLayer(this IServiceCollection services)
    {
        services.AddScoped<ITipoContenedorService, TipoContenedorService>();
        services.AddScoped<IContenedorService, ContenedorService>();
        services.AddScoped<IImagenService, ImagenService>();
        services.AddScoped<IConfiguracionService, ConfiguracionService>();

        services.AddScoped<IJwtService, JwtService>();
        services.AddScoped<IAuthService, AuthService>();

        return services;
    }
}