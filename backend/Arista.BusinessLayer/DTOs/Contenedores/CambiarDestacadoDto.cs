using System.ComponentModel.DataAnnotations;

namespace Arista.BusinessLayer.DTOs.Contenedores;

public class CambiarDestacadoDto
{
    [Required]
    public bool? Destacado { get; set; }
}
