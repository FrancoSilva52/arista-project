using Arista.BusinessLayer.DTOs.Imagenes;

namespace Arista.BusinessLayer.Services.Interfaces;

public interface IImageStorageService
{
    Task<ArchivoSubido> SubirImagenAsync(ImagenSubida imagen);
    Task EliminarImagenAsync(string publicId);
}