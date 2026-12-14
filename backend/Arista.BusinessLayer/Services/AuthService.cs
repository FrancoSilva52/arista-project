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

        if (usuario is null || !await _userManager.CheckPasswordAsync(usuario, dto.Password)) return null;

        var roles = await _userManager.GetRolesAsync(usuario);
        var (token, expira) = _jwtService.GenerarToken(usuario, roles);
        return new LoginResponseDto { Token = token, ExpiraEn = expira, Email = usuario.Email! };
    }
}
