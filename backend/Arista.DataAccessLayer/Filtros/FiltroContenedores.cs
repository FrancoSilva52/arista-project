using Arista.DataAccessLayer.Models.Enums;

namespace Arista.DataAccessLayer.Filtros;

public class FiltroContenedores
{
    public string? Texto { get; set; }
    public int? TipoContenedorId { get; set; }
    public Medida? Medida { get; set; }
    public Condicion? Condicion { get; set; }
    public Modalidad? Modalidad { get; set; }
    public Disponibilidad? Disponibilidad { get; set; }
    public bool? Destacado { get; set; }

    public decimal? PrecioVentaMinimo { get; set; }
    public decimal? PrecioVentaMaximo { get; set; }
    public decimal? PrecioAlquilerMinimo { get; set; }
    public decimal? PrecioAlquilerMaximo { get; set; }
}
