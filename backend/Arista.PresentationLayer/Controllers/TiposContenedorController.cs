using Microsoft.AspNetCore.Mvc;
using Arista.BusinessLayer.DTOs.Tipos;
using Arista.BusinessLayer.Services;

namespace Arista.PresentationLayer.Controllers;

[ApiController]
[Route("api/tipos-contenedor")]
public class TiposContenedorController : ControllerBase
{
    private readonly ITipoContenedorService _service;

    public TiposContenedorController(ITipoContenedorService service)
    {
        _service = service;
    }

    [HttpGet]
    public async Task<ActionResult<List<TipoContenedorDto>>> Listar()
    {
        return Ok(await _service.ListarAsync());
    }
}