using Arista.BusinessLayer.DTOs.Imagenes;
using Arista.BusinessLayer.Services.Interfaces;
using CloudinaryDotNet;
using CloudinaryDotNet.Actions;
using Microsoft.Extensions.Configuration;

namespace Arista.BusinessLayer.Services.Imagenes;

public class CloudinaryImageStorageService : IImageStorageService
{
    private readonly Cloudinary _cloudinary;

    public CloudinaryImageStorageService(IConfiguration configuration)
    {
        var cloudName = configuration["Cloudinary:CloudName"];
        var apiKey = configuration["Cloudinary:ApiKey"];
        var apiSecret = configuration["Cloudinary:ApiSecret"];

        var account = new Account(cloudName, apiKey, apiSecret);
        _cloudinary = new Cloudinary(account);
    }

    public async Task<ArchivoSubido> SubirImagenAsync(ImagenSubida imagen)
    {
        var parametros = new ImageUploadParams
        {
            File = new FileDescription(
                imagen.NombreArchivo,
                imagen.Archivo
            ),
            Folder = "arista"
        };

        var resultado = await _cloudinary.UploadAsync(parametros);

        if (resultado.Error != null)
        {
            throw new Exception($"Error al subir la imagen: {resultado.Error.Message}");
        }

        return new ArchivoSubido
        {
            Url = resultado.SecureUrl?.ToString() ?? string.Empty,
            PublicId = resultado.PublicId
        };
    }

    public async Task EliminarImagenAsync(string publicId)
    {
        var parametros = new DeletionParams(publicId);

        var resultado = await _cloudinary.DestroyAsync(parametros);

        if (resultado.Error != null)
        {
            throw new Exception($"Error al eliminar la imagen: {resultado.Error.Message}");
        }
    }
}