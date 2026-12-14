namespace Arista.BusinessLayer.DTOs.Contenedores;

public class MovimientoDto
{
    public int Id { get; set; }
    public string? DisponibilidadAnterior { get; set; }
    public string DisponibilidadNueva { get; set; } = string.Empty;
    public string? Comentario { get; set; }
    public string Usuario { get; set; } = string.Empty;
    public DateTime Fecha { get; set; }
}
