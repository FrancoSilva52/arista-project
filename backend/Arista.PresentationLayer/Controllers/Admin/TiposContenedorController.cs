using Microsoft.AspNetCore.Mvc;
using Arista.BusinessLayer.DTOs.Tipos;
using Arista.BusinessLayer.Services;

namespace Arista.PresentationLayer.Controllers.Admin;

[Route("api/admin/tipos-contenedor")]
public class TiposContenedorController : AdminControllerBase
{
    private readonly ITipoContenedorService _service;

    public TiposContenedorController(ITipoContenedorService service)
    {
        _service = service;
    }

    [HttpPost]
    public async Task<ActionResult<TipoContenedorDto>> Crear(TipoContenedorFormDto dto)
    {
        var creado = await _service.CrearAsync(dto);
        return Created("/api/tipos-contenedor", creado);
    }

    [HttpPut("{id:int}")]
    public async Task<IActionResult> Actualizar(int id, TipoContenedorFormDto dto)
    {
        await _service.ActualizarAsync(id, dto);
        return NoContent();
    }

    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Eliminar(int id)
    {
        await _service.EliminarAsync(id);
        return NoContent();
    }
}
