using Arista.BusinessLayer.DTOs.Imagenes;
using Arista.BusinessLayer.Services.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace Arista.Presentation.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ImagenesController : ControllerBase
{
    private readonly IImageStorageService _imageStorageService;

    public ImagenesController(IImageStorageService imageStorageService)
    {
        _imageStorageService = imageStorageService;
    }

    [HttpPost("subir")]
    public async Task<IActionResult> SubirImagen(IFormFile archivo)
    {
        if (archivo == null || archivo.Length == 0)
            return BadRequest("Debe seleccionar una imagen.");

        if (!archivo.ContentType.StartsWith("image/"))
            return BadRequest("El archivo debe ser una imagen.");

        await using var stream = archivo.OpenReadStream();

        var imagen = new ImagenSubida
        {
            Archivo = stream,
            NombreArchivo = archivo.FileName,
            TipoContenido = archivo.ContentType
        };

        var resultado = await _imageStorageService.SubirImagenAsync(imagen);

        return Ok(resultado);
    }

    [HttpDelete("eliminar")]
    public async Task<IActionResult> EliminarImagen([FromQuery] string publicId)
    {
        if (string.IsNullOrWhiteSpace(publicId))
            return BadRequest("Debe proporcionar el PublicId.");

        await _imageStorageService.EliminarImagenAsync(publicId);

        return Ok(new { mensaje = "Imagen eliminada correctamente." });
    }
}