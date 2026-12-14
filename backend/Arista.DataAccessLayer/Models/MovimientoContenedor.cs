using Arista.DataAccessLayer.Models.Enums;

namespace Arista.DataAccessLayer.Models;

public class MovimientoContenedor
{
    public int Id { get; set; }
    public int ContenedorId { get; set; }
    public Contenedor Contenedor { get; set; } = null!;

    public Disponibilidad? DisponibilidadAnterior { get; set; }
    public Disponibilidad DisponibilidadNueva { get; set; }
    public string? Comentario { get; set; }
    public string Usuario { get; set; } = string.Empty;
    public DateTime Fecha { get; set; }
}
