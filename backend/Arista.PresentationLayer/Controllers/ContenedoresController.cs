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
        [FromQuery] ContenedorFiltroDto filtro)
    {
        return Ok(await _service.ListarPublicosAsync(filtro));
    }

    [HttpGet("sitemap")]
public async Task<ActionResult<List<ContenedorSitemapDto>>> Sitemap()
{
    return Ok(await _service.ListarParaSitemapAsync());
}

    [HttpGet("destacados")]
    public async Task<ActionResult<List<ContenedorListadoDto>>> Destacados()
    {
        return Ok(await _service.ListarDestacadosAsync());
    }

    [HttpGet("{id:int}")]
    public async Task<ActionResult<ContenedorDetalleDto>> Obtener(int id)
    {
        return Ok(await _service.ObtenerAsync(id));
    }
}
