namespace Arista.DataAccessLayer.Models;


public class TipoContenedor //contenedor en la BD
{

  public int Id { get; set; }  // identificador unico  // EF lo toma como clave primaria por llamarse Id


  public string Nombre { get; set; } = string.Empty;// nombre del tipo de contenedor


// HT-04 agrega acá:
// public List<Contenedor> Contenedores { get; set; } = new();
}
