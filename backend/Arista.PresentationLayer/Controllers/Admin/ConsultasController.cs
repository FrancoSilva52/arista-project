using Microsoft.AspNetCore.Mvc;
using Arista.BusinessLayer.DTOs.Consultas;
using Arista.BusinessLayer.Services;
using Arista.Common.DTOs;
using Arista.DataAccessLayer.Models.Enums;

namespace Arista.PresentationLayer.Controllers.Admin;

[Route("api/admin/[controller]")]
public class ConsultasController : AdminControllerBase
{
    private readonly IConsultaService _service;

    public ConsultasController(IConsultaService service)
    {
        _service = service;
    }

    [HttpGet]
    public async Task<ActionResult<PagedResult<ConsultaListadoDto>>> Listar(
        [FromQuery] EstadoConsulta? estado, [FromQuery] TipoConsulta? tipo,
        [FromQuery] int page = 1, [FromQuery] int pageSize = 20)
    {
        return Ok(await _service.ListarAsync(estado, tipo, page, pageSize));
    }

    [HttpGet("nuevas")]
    public async Task<ActionResult> ContarNuevas()
    {
        return Ok(new { cantidad = await _service.ContarNuevasAsync() });
    }

    [HttpGet("{id:int}")]
    public async Task<ActionResult<ConsultaDetalleDto>> Obtener(int id)
    {
        return Ok(await _service.ObtenerAsync(id));
    }

    [HttpPatch("{id:int}")]
    public async Task<IActionResult> Actualizar(int id, ActualizarConsultaDto dto)
    {
        await _service.ActualizarAsync(id, dto);
        return NoContent();
    }
}
