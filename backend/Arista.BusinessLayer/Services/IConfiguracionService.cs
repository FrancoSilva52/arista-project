using Arista.BusinessLayer.DTOs.Configuracion;

namespace Arista.BusinessLayer.Services;

public interface IConfiguracionService
{
    Task<ConfiguracionDto?> ObtenerConfiguracionAsync();

    Task ActualizarAsync(UpdateConfiguracionDto dto);
}