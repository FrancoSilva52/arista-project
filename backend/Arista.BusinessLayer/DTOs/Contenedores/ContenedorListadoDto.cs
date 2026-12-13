namespace Arista.BusinessLayer.DTOs.Contenedores;

public class ContenedorListadoDto
{
    public int Id { get; set; }
    public string Titulo { get; set; } = string.Empty;
    public string Slug { get; set; } = string.Empty;
    public int TipoContenedorId { get; set; }
    public string Tipo { get; set; } = string.Empty;
    public string Medida { get; set; } = string.Empty;
    public string MedidaTexto { get; set; } = string.Empty;
    public string Condicion { get; set; } = string.Empty;
    public string Modalidad { get; set; } = string.Empty;
    public decimal? Precio { get; set; }
    public decimal? PrecioAlquilerMensual { get; set; }
    public string Moneda { get; set; } = "USD";
    public string Disponibilidad { get; set; } = string.Empty;
    public bool Destacado { get; set; }
    public string? ImagenPrincipalUrl { get; set; }
}