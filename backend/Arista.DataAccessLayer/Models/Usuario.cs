using Microsoft.AspNetCore.Identity;

namespace Arista.DataAccessLayer.Models;

public class Usuario : IdentityUser
{
    public string Nombre { get; set; } = string.Empty;
}
