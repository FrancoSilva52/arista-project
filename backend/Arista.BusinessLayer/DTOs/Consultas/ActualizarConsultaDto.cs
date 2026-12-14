using System.ComponentModel.DataAnnotations;
using Arista.DataAccessLayer.Models.Enums;

namespace Arista.BusinessLayer.DTOs.Consultas;

public class ActualizarConsultaDto
{
    [Required(ErrorMessage = "Elegí un estado")]
    [EnumDataType(typeof(EstadoConsulta), ErrorMessage = "Estado inválido")]
    public EstadoConsulta? Estado { get; set; }

    [StringLength(1000, ErrorMessage = "La nota puede tener hasta 1000 caracteres")]
    public string? NotaInterna { get; set; }

    [StringLength(80, ErrorMessage = "El responsable puede tener hasta 80 caracteres")]
    public string? Responsable { get; set; }
}
