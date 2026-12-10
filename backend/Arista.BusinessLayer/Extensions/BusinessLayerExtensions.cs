using Microsoft.Extensions.DependencyInjection;
using Arista.BusinessLayer.Services;

namespace Arista.BusinessLayer.Extensions;

public static class BusinessLayerExtensions
{
    /// <summary>
    /// Registra los servicios de la capa de negocio.
    /// La API solo llama a builder.Services.AddBusinessLayer().
    /// </summary>
    public static IServiceCollection AddBusinessLayer(this IServiceCollection services)
    {
        services.AddScoped<ITipoContenedorService, TipoContenedorService>();

        return services;
    }
}