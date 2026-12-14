
namespace Arista.DataAccessLayer.Models;

public class ConfiguracionSitio
{
    public int Id { get; set; }

    public string NombreSitio { get; set; } = string.Empty;

    public string? Descripcion { get; set; }

    public string? Telefono { get; set; }

    public string? WhatsApp { get; set; }

    public string? WhatsAppMensaje { get; set; }

    public string? TiempoRespuesta { get; set; }

    public string? Email { get; set; }

    public string? Direccion { get; set; }

    public string? HorarioAtencion { get; set; }

    public string? LogoUrl { get; set; }

    public DateTime FechaModificacion { get; set; }
}
