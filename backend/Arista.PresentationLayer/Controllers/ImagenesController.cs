using Arista.BusinessLayer.DTOs.Contenedores;
using Arista.BusinessLayer.DTOs.Imagenes;
using Arista.BusinessLayer.Services;
using Arista.BusinessLayer.Services.Interfaces;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authorization;

namespace Arista.Presentation.Controllers;

[Authorize(Roles = "Admin")]
[ApiController]
[Route("api/[controller]")]
public class ImagenesController : ControllerBase
{
    private readonly IImageStorageService _imageStorageService;
    private readonly IImagenService _imagenService;

    public ImagenesController(
        IImageStorageService imageStorageService,
        IImagenService imagenService)
    {
        _imageStorageService = imageStorageService;
        _imagenService = imagenService;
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

    [HttpPost("contenedor/{contenedorId}")]
    public async Task<IActionResult> RegistrarImagen(
        int contenedorId,
        [FromBody] RegistrarImagenDto dto)
    {
        try
        {
            var resultado = await _imagenService.AgregarAsync(
                contenedorId,
                dto.Url,
                dto.PublicId);

            return Ok(resultado);
        }
        catch (KeyNotFoundException ex)
        {
            return NotFound(new { mensaje = ex.Message });
        }
        catch (ArgumentException ex)
        {
            return BadRequest(new { mensaje = ex.Message });
        }
    }

    [HttpDelete("eliminar")]
    public async Task<IActionResult> EliminarImagen([FromQuery] int id)
    {
        try
        {
            await _imagenService.EliminarAsync(id);
            return Ok(new { mensaje = "Imagen eliminada correctamente." });
        }
        catch (KeyNotFoundException ex)
        {
            return NotFound(new { mensaje = ex.Message });
        }
    }

    [HttpPut("~/api/admin/contenedores/{contenedorId:int}/imagenes/{imagenId:int}/principal")]
    public async Task<IActionResult> MarcarPrincipal(int contenedorId, int imagenId)
    {
        await _imagenService.MarcarPrincipalAsync(contenedorId, imagenId);
        return NoContent();
    }

    [HttpPut("~/api/admin/contenedores/{contenedorId:int}/imagenes/orden")]
    public async Task<IActionResult> Reordenar(int contenedorId, ReordenarImagenesDto dto)
    {
        await _imagenService.ReordenarAsync(contenedorId, dto.Ids);
        return NoContent();
    }

    [HttpDelete("~/api/admin/contenedores/{contenedorId:int}/imagenes/{imagenId:int}")]
    public async Task<IActionResult> Borrar(int contenedorId, int imagenId)
    {
        await _imagenService.BorrarAsync(contenedorId, imagenId);
        return NoContent();
    }
}
