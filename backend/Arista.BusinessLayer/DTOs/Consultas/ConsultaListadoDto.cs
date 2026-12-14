namespace Arista.BusinessLayer.DTOs.Consultas;

public class ConsultaListadoDto
{
    public int Id { get; set; }
    public string Numero { get; set; } = string.Empty;
    public string Tipo { get; set; } = string.Empty;
    public string Estado { get; set; } = string.Empty;
    public DateTime Fecha { get; set; }
    public string Nombre { get; set; } = string.Empty;
    public string? Email { get; set; }
    public string? Telefono { get; set; }
    public string Producto { get; set; } = string.Empty;
    public string? Modalidad { get; set; }
    public int Cantidad { get; set; }
}
