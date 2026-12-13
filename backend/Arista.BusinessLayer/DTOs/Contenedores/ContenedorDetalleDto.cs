namespace Arista.BusinessLayer.DTOs.Contenedores;

public class ContenedorDetalleDto : ContenedorListadoDto
{
    public string? Descripcion { get; set; }
    public string? MedidaDetalle { get; set; }
    public string? Capacidad { get; set; }
    public string? Ubicacion { get; set; }
    public List<ImagenDto> Imagenes { get; set; } = new();
}