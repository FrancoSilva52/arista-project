using System.ComponentModel.DataAnnotations;
using Arista.DataAccessLayer.Models.Enums;

namespace Arista.BusinessLayer.DTOs.Contenedores;

public class CambiarDisponibilidadDto
{
    [Required(ErrorMessage = "Elegí una disponibilidad")]
    [EnumDataType(typeof(Disponibilidad), ErrorMessage = "Disponibilidad inválida")]
    public Disponibilidad? Disponibilidad { get; set; }

    [StringLength(300)]
    public string? Comentario { get; set; }
}
