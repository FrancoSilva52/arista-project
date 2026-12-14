using Microsoft.AspNetCore.Mvc;

namespace Arista.PresentationLayer.Controllers.Admin;

public class PingController : AdminControllerBase
{
    [HttpGet]
    public IActionResult Get() => Ok(new { mensaje = $"Hola, {User.Identity?.Name}" });
}
