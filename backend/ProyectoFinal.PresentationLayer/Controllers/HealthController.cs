using Microsoft.AspNetCore.Mvc;

namespace ProyectoFinal.PresentationLayer.Controllers;

/// <summary>
/// Endpoint de prueba: sirve para comprobar que la API está levantada
/// (y que el frontend la puede llamar, o sea, que CORS está bien).
/// </summary>
[ApiController]
[Route("api/[controller]")]   // → /api/health
public class HealthController : ControllerBase
{
    [HttpGet]
    public IActionResult Get()
    {
        return Ok(new
        {
            status = "ok",
            service = "ProyectoFinal API",
            timestamp = DateTime.UtcNow
        });
    }
}
