using Microsoft.AspNetCore.Mvc;
using Arista.BusinessLayer.DTOs.Contenedores;
using Arista.BusinessLayer.Services;
using Arista.Common.DTOs;

namespace Arista.PresentationLayer.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ContenedoresController : ControllerBase
{
    private readonly IContenedorService _service;

    public ContenedoresController(IContenedorService service)
    {
        _service = service;
    }

    [HttpGet]
    public async Task<ActionResult<PagedResult<ContenedorListadoDto>>> Listar(
        [FromQuery] int page = 1, [FromQuery] int pageSize = 12)
    {
        return Ok(await _service.ListarPublicosAsync(page, pageSize));
    }

    [HttpGet("{id:int}")]
    public async Task<ActionResult<ContenedorDetalleDto>> Obtener(int id)
    {
        return Ok(await _service.ObtenerAsync(id));
    }
}
