using System.ComponentModel.DataAnnotations;
using Arista.DataAccessLayer.Models.Enums;

namespace Arista.BusinessLayer.DTOs.Contenedores;

public class ContenedorFiltroDto
{
    [StringLength(80)]
    public string? Q { get; set; }

    [Range(1, int.MaxValue)]
    public int? TipoContenedorId { get; set; }

    public Medida? Medida { get; set; }

    public Condicion? Condicion { get; set; }

    public Modalidad? Modalidad { get; set; }

    public Disponibilidad? Disponibilidad { get; set; }

    public bool? Destacado { get; set; }

    [Range(0, double.MaxValue)]
    public decimal? PrecioVentaMinimo { get; set; }

    [Range(0, double.MaxValue)]
    public decimal? PrecioVentaMaximo { get; set; }

    [Range(0, double.MaxValue)]
    public decimal? PrecioAlquilerMinimo { get; set; }

    [Range(0, double.MaxValue)]
    public decimal? PrecioAlquilerMaximo { get; set; }

    public int Page { get; set; } = 1;

    public int PageSize { get; set; } = 12;
}