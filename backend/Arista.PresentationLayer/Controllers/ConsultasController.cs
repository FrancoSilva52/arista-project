using Microsoft.AspNetCore.Mvc;
using Arista.BusinessLayer.DTOs.Consultas;
using Arista.BusinessLayer.Services;

namespace Arista.PresentationLayer.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ConsultasController : ControllerBase
{
    private readonly IConsultaService _service;

    public ConsultasController(IConsultaService service)
    {
        _service = service;
    }

    [HttpPost]
    public async Task<ActionResult<ConsultaCreadaDto>> Crear(CreateConsultaDto dto)
    {
        var creada = await _service.CrearAsync(dto);

        return StatusCode(StatusCodes.Status201Created, creada);
    }
}
