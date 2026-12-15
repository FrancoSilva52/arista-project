using System.ComponentModel.DataAnnotations;

namespace Arista.BusinessLayer.DTOs.Contenedores;

public class ContenedorFiltroDto
{
    [StringLength(80)]
    public string? Q { get; set; }

    public int Page { get; set; } = 1;

    public int PageSize { get; set; } = 12;
}
