using System.ComponentModel.DataAnnotations;

namespace Arista.BusinessLayer.DTOs.Tipos;

public class TipoContenedorFormDto
{
    [Required(ErrorMessage = "El nombre es obligatorio")]
    [StringLength(60, MinimumLength = 2, ErrorMessage = "Entre 2 y 60 caracteres")]
    public string Nombre { get; set; } = string.Empty;
}
