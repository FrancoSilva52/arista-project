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
}