namespace Arista.BusinessLayer.DTOs.Imagenes;

public class ImagenSubida
{
    public Stream Archivo { get; set; } = Stream.Null;
    public string NombreArchivo { get; set; } = string.Empty;
    public string TipoContenido { get; set; } = string.Empty;
}