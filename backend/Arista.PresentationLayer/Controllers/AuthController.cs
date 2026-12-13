using Microsoft.AspNetCore.Mvc;
using Arista.BusinessLayer.DTOs.Auth;
using Arista.BusinessLayer.Services;

namespace Arista.PresentationLayer.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AuthController : ControllerBase
{
    private readonly IAuthService _authService;

    public AuthController(IAuthService authService)
    {
        _authService = authService;
    }

    [HttpPost("login")]
    public async Task<ActionResult<LoginResponseDto>> Login(LoginDto dto)
    {
        var resultado = await _authService.LoginAsync(dto);
        if (resultado is null) return Unauthorized(new { error = "Credenciales inválidas" });
        return Ok(resultado);
    }
}
