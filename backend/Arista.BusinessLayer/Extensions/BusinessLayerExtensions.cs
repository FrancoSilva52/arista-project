

using Microsoft.Extensions.DependencyInjection;
using Arista.BusinessLayer.Services;
using Arista.BusinessLayer.Services.Interfaces;
using Arista.BusinessLayer.Services.Imagenes;

namespace Arista.BusinessLayer.Extensions;

public static class BusinessLayerExtensions
{
    public static IServiceCollection AddBusinessLayer(this IServiceCollection services)
    {
        services.AddScoped<ITipoContenedorService, TipoContenedorService>();
        services.AddScoped<IContenedorService, ContenedorService>();
        services.AddScoped<IMovimientoService, MovimientoService>();
        services.AddScoped<IImagenService, ImagenService>();
        services.AddScoped<IConsultaService, ConsultaService>();

        services.AddScoped<IConfiguracionService, ConfiguracionService>();
        services.AddScoped<IImageStorageService, CloudinaryImageStorageService>();

        services.AddScoped<IJwtService, JwtService>();
        services.AddScoped<IAuthService, AuthService>();

        return services;
    }
}
