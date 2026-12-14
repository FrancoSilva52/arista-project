using Microsoft.AspNetCore.Identity;
using Arista.BusinessLayer.DTOs.Auth;
using Arista.DataAccessLayer.Models;

namespace Arista.BusinessLayer.Services;

public interface IAuthService
{
    Task<LoginResponseDto?> LoginAsync(LoginDto dto);
}

public class AuthService : IAuthService
{
    private readonly UserManager<Usuario> _userManager;
    private readonly IJwtService _jwtService;

    public AuthService(UserManager<Usuario> userManager, IJwtService jwtService)
    {
        _userManager = userManager;
        _jwtService = jwtService;
    }

    public async Task<LoginResponseDto?> LoginAsync(LoginDto dto)
    {
        var usuario = await _userManager.FindByEmailAsync(dto.Email);

        if (usuario is null || await _userManager.IsLockedOutAsync(usuario)) return null;

        if (!await _userManager.CheckPasswordAsync(usuario, dto.Password))
        {
            var registroIntento = await _userManager.AccessFailedAsync(usuario);
            if (!registroIntento.Succeeded)
                throw new InvalidOperationException("No se pudo registrar el intento de inicio de sesión.");

            return null;
        }

        var reinicioIntentos = await _userManager.ResetAccessFailedCountAsync(usuario);
        if (!reinicioIntentos.Succeeded)
            throw new InvalidOperationException("No se pudo restablecer el contador de intentos.");

        var roles = await _userManager.GetRolesAsync(usuario);
        var (token, expira) = _jwtService.GenerarToken(usuario, roles);
        return new LoginResponseDto { Token = token, ExpiraEn = expira, Email = usuario.Email! };
    }
}
