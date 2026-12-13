using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace Arista.PresentationLayer.Controllers.Admin;

[ApiController]
[Authorize(Roles = "Admin")]
[Route("api/admin/[controller]")]
public abstract class AdminControllerBase : ControllerBase
{
    protected string UsuarioActual =>
        User.FindFirstValue(ClaimTypes.Email) ?? User.FindFirstValue("email") ?? "desconocido";
}
