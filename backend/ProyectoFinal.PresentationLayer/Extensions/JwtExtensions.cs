using System.Text;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.IdentityModel.Tokens;

namespace ProyectoFinal.PresentationLayer.Extensions;

public static class JwtExtensions
{
    /// <summary>
    /// Deja la API lista para validar tokens JWT (esquema Bearer).
    /// Todavía no hay usuarios ni login: eso se suma con Identity, un AuthService y un JwtService.
    /// </summary>
    public static IServiceCollection AddJwtAuthentication(this IServiceCollection services, IConfiguration configuration)
    {
        var jwt = configuration.GetSection("JwtSettings");
        var secretKey = jwt["SecretKey"];

        if (string.IsNullOrWhiteSpace(secretKey) || secretKey.Length < 32)
        {
            throw new InvalidOperationException(
                "Falta JwtSettings:SecretKey (mínimo 32 caracteres). " +
                "En local: JwtSettings__SecretKey en el archivo .env.dev de la raíz. " +
                "Publicado: variable de entorno JwtSettings__SecretKey.");
        }

        services.AddAuthentication(options =>
        {
            options.DefaultAuthenticateScheme = JwtBearerDefaults.AuthenticationScheme;   // "Bearer"
            options.DefaultChallengeScheme = JwtBearerDefaults.AuthenticationScheme;
        })
        .AddJwtBearer(options =>
        {
            options.TokenValidationParameters = new TokenValidationParameters
            {
                ValidateIssuer = true,
                ValidateAudience = true,
                ValidateLifetime = true,            // rechaza tokens vencidos
                ValidateIssuerSigningKey = true,    // comprueba la firma
                ValidIssuer = jwt["Issuer"],
                ValidAudience = jwt["Audience"],
                IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(secretKey))
            };
        });

        services.AddAuthorization();
        return services;
    }
}
