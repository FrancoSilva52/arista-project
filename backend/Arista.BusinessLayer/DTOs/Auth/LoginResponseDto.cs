namespace Arista.BusinessLayer.DTOs.Auth;

public class LoginResponseDto
{
    public string Token { get; set; } = string.Empty;
    public DateTime ExpiraEn { get; set; }
    public string Email { get; set; } = string.Empty;
}
