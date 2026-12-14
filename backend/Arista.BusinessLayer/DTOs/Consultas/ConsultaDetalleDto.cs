namespace Arista.BusinessLayer.DTOs.Consultas;

public class ConsultaDetalleDto : ConsultaListadoDto
{
    public int? ContenedorId { get; set; }
    public string? ContenedorTitulo { get; set; }
    public string? LocalidadEntrega { get; set; }
    public int? PlazoAlquilerMeses { get; set; }
    public DateTime? FechaEstimada { get; set; }
    public string? Mensaje { get; set; }
    public string? Responsable { get; set; }
    public string? NotaInterna { get; set; }
}
