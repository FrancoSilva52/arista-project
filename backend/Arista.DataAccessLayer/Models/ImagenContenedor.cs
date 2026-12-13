
namespace Arista.DataAccessLayer.Models;

public class ImagenContenedor
{
    public int Id { get; set; }

    public int ContenedorId { get; set; }
    public Contenedor Contenedor { get; set; } = null!;

    public string Url { get; set; } = string.Empty;
    public string PublicId { get; set; } = string.Empty;

    public int Orden { get; set; }
    public bool EsPrincipal { get; set; }
}
