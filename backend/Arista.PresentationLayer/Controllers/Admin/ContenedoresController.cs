using Microsoft.AspNetCore.Mvc;
using Arista.BusinessLayer.DTOs.Contenedores;
using Arista.BusinessLayer.Services;
using Arista.Common.DTOs;

namespace Arista.PresentationLayer.Controllers.Admin;

public class ContenedoresController : AdminControllerBase
{
    private readonly IContenedorService _service;

    public ContenedoresController(IContenedorService service)
    {
        _service = service;
    }

    [HttpGet]
    public async Task<ActionResult<PagedResult<ContenedorListadoDto>>> Listar(
        [FromQuery] int page = 1, [FromQuery] int pageSize = 20)
    {
        return Ok(await _service.ListarAdminAsync(page, pageSize));
    }

    [HttpGet("{id:int}")]
    public async Task<ActionResult<ContenedorDetalleDto>> Obtener(int id)
    {
        return Ok(await _service.ObtenerAsync(id));
    }

    [HttpPost]
    public async Task<ActionResult<ContenedorDetalleDto>> Crear(CreateContenedorDto dto)
    {
        var creado = await _service.CrearAsync(dto);
        return CreatedAtAction(nameof(Obtener), new { id = creado.Id }, creado);
    }

    [HttpPut("{id:int}")]
    public async Task<IActionResult> Actualizar(int id, UpdateContenedorDto dto)
    {
        await _service.ActualizarAsync(id, dto, UsuarioActual);
        return NoContent();
    }

    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Eliminar(int id)
    {
        await _service.EliminarAsync(id);
        return NoContent();
    }

    [HttpPatch("{id:int}/disponibilidad")]
    public async Task<IActionResult> CambiarDisponibilidad(int id, CambiarDisponibilidadDto dto)
    {
        await _service.CambiarDisponibilidadAsync(id, dto.Disponibilidad!.Value, dto.Comentario, UsuarioActual);
        return NoContent();
    }
}
