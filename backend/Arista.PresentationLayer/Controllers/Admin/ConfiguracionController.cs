using Microsoft.AspNetCore.Mvc;
using Arista.BusinessLayer.DTOs.Configuracion;
using Arista.BusinessLayer.Services;

namespace Arista.PresentationLayer.Controllers.Admin;

[Route("api/admin/[controller]")]
public class ConfiguracionController : AdminControllerBase
{
    private readonly IConfiguracionService _service;

    public ConfiguracionController(IConfiguracionService service)
    {
        _service = service;
    }

    [HttpPut]
    public async Task<IActionResult> Actualizar(UpdateConfiguracionDto dto)
    {
        await _service.ActualizarAsync(dto);
        return NoContent();
    }
}
