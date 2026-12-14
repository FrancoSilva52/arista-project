using Arista.BusinessLayer.Services;
using Microsoft.AspNetCore.Mvc;

namespace Arista.Presentation.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ConfiguracionController : ControllerBase
{
    private readonly IConfiguracionService _configuracionService;

    public ConfiguracionController(IConfiguracionService configuracionService)
    {
        _configuracionService = configuracionService;
    }

    [HttpGet]
    public async Task<IActionResult> Obtener()
    {
        var configuracion = await _configuracionService.ObtenerConfiguracionAsync();

        if (configuracion == null)
            return NotFound();

        return Ok(configuracion);
    }
}