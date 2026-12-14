using System.ComponentModel.DataAnnotations;
using Arista.DataAccessLayer.Models.Enums;

namespace Arista.BusinessLayer.DTOs.Consultas;

public class CreateConsultaDto
{
    [Required(ErrorMessage = "Indicá si es consulta o cotización")]
    [EnumDataType(typeof(TipoConsulta))]
    public TipoConsulta? Tipo { get; set; }

    public int? ContenedorId { get; set; }
    public int? TipoContenedorId { get; set; }

    [EnumDataType(typeof(Medida))]
    public Medida? Medida { get; set; }

    [EnumDataType(typeof(Modalidad))]
    public Modalidad? Modalidad { get; set; }

    [Range(1, 100, ErrorMessage = "La cantidad tiene que estar entre 1 y 100")]
    public int Cantidad { get; set; } = 1;

    [StringLength(120)]
    public string? LocalidadEntrega { get; set; }

    [Range(1, 120, ErrorMessage = "El plazo tiene que estar entre 1 y 120 meses")]
    public int? PlazoAlquilerMeses { get; set; }

    public DateTime? FechaEstimada { get; set; }

    [Required(ErrorMessage = "El nombre es obligatorio")]
    [StringLength(80, MinimumLength = 2)]
    public string Nombre { get; set; } = string.Empty;

    [EmailAddress(ErrorMessage = "El email no es válido")]
    [StringLength(120)]
    public string? Email { get; set; }

    [StringLength(30)]
    public string? Telefono { get; set; }

    [StringLength(1000)]
    public string? Mensaje { get; set; }

    /// <summary>
    /// Campo trampa: una persona lo deja vacío;
    /// un robot lo completa.
    /// </summary>
    public string? Sitio { get; set; }
}
