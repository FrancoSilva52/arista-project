
using Arista.DataAccessLayer.Models.Enums;

namespace Arista.DataAccessLayer.Models;

public class Consulta
{
    public int Id { get; set; }
    public TipoConsulta Tipo { get; set; }

    // Producto de interes
    public int? ContenedorId { get; set; }
    public Contenedor? Contenedor { get; set; }

    public int? TipoContenedorId { get; set; }
    public TipoContenedor? TipoContenedor { get; set; }

    public Medida? Medida { get; set; }

    // Datos de cotizacion
    public Modalidad? Modalidad { get; set; }
    public int Cantidad { get; set; } = 1;
    public string? LocalidadEntrega { get; set; }
    public int? PlazoAlquilerMeses { get; set; }
    public DateTime? FechaEstimada { get; set; }

    // Datos de contacto
    public string Nombre { get; set; } = string.Empty;
    public string? Email { get; set; }
    public string? Telefono { get; set; }
    public string? Mensaje { get; set; }

    // Seguimiento
    public EstadoConsulta Estado { get; set; } = EstadoConsulta.Nueva;
    public string? Responsable { get; set; }
    public string? NotaInterna { get; set; }
    public DateTime Fecha { get; set; }
}
