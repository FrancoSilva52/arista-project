using System.ComponentModel.DataAnnotations;

namespace Arista.BusinessLayer.DTOs.Contenedores;

public class ReordenarImagenesDto
{
    [Required(ErrorMessage = "Mandá la lista de fotos")]
    [MinLength(1, ErrorMessage = "Mandá la lista de fotos")]
    public List<int> Ids { get; set; } = new();
}
