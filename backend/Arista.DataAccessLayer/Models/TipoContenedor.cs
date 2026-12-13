namespace Arista.DataAccessLayer.Models;

public class TipoContenedor
{
    public int Id { get; set; }

    public string Nombre { get; set; } = string.Empty;

    // Relación con los contenedores
    public List<Contenedor> Contenedores { get; set; } = new();
}