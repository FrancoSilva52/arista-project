using Microsoft.AspNetCore.Mvc;
using Arista.BusinessLayer.DTOs.Contenedores;
using Arista.BusinessLayer.Services;
using Arista.Common.DTOs;

namespace Arista.PresentationLayer.Controllers.Admin;

[Route("api/admin/[controller]")]
public class ContenedoresController : AdminControllerBase
{
    private readonly IContenedorService _service;
    private readonly IMovimientoService _movimientoService;

    public ContenedoresController(IContenedorService service, IMovimientoService movimientoService)
    {
        _service = service;
        _movimientoService = movimientoService;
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

    [HttpGet("{id:int}/movimientos")]
    public async Task<ActionResult<List<MovimientoDto>>> Movimientos(int id)
    {
        return Ok(await _movimientoService.ListarPorContenedorAsync(id));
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

    [HttpPatch("{id:int}/destacado")]
    public async Task<IActionResult> CambiarDestacado(int id, CambiarDestacadoDto dto)
    {
        await _service.CambiarDestacadoAsync(id, dto.Destacado!.Value);
        return NoContent();
    }
}
