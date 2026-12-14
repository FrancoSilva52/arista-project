using Arista.BusinessLayer.DTOs.Configuracion;
using Arista.DataAccessLayer.Repositories;

namespace Arista.BusinessLayer.Services;

public class ConfiguracionService : IConfiguracionService
{
    private readonly IConfiguracionRepository _configuracionRepository;

    public ConfiguracionService(IConfiguracionRepository configuracionRepository)
    {
        _configuracionRepository = configuracionRepository;
    }

    public async Task<ConfiguracionDto?> ObtenerConfiguracionAsync()
    {
        var configuracion = await _configuracionRepository.ObtenerAsync();

        if (configuracion == null)
            return null;

        return new ConfiguracionDto
        {
         Id = configuracion.Id,
          NombreSitio = configuracion.NombreSitio,
          Descripcion = configuracion.Descripcion,
          Telefono = configuracion.Telefono,
          WhatsAppNumero = configuracion.WhatsApp,
          WhatsAppMensaje = configuracion.WhatsAppMensaje,
          EmailContacto = configuracion.Email,
          Direccion = configuracion.Direccion,
          HorarioAtencion = configuracion.HorarioAtencion,
          TiempoRespuesta = configuracion.TiempoRespuesta,
          LogoUrl = configuracion.LogoUrl,
          FechaModificacion = configuracion.FechaModificacion
        };
    }

    public async Task ActualizarAsync(UpdateConfiguracionDto dto)
    {
        var c = await _configuracionRepository.ObtenerParaEditarAsync()
            ?? throw new KeyNotFoundException("No existe la configuración del sitio");

        c.WhatsApp = dto.WhatsAppNumero.Trim();
        c.WhatsAppMensaje = dto.WhatsAppMensaje.Trim();
        c.Email = Limpiar(dto.EmailContacto);
        c.HorarioAtencion = Limpiar(dto.HorarioAtencion);
        c.TiempoRespuesta = Limpiar(dto.TiempoRespuesta);
        c.FechaModificacion = DateTime.UtcNow;

        await _configuracionRepository.GuardarCambiosAsync();
    }

    private static string? Limpiar(string? texto) => string.IsNullOrWhiteSpace(texto) ? null : texto.Trim();
}
