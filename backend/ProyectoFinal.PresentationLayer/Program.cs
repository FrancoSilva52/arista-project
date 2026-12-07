using Microsoft.EntityFrameworkCore;
using ProyectoFinal.DataAccessLayer.Data;
using ProyectoFinal.PresentationLayer.Extensions;
using ProyectoFinal.PresentationLayer.Middlewares;

// Variables de entorno locales: .env.dev en la raíz del repo (antes de crear el builder,
// así también aplica ASPNETCORE_ENVIRONMENT).
DotEnvLoader.Load(".env.dev");

var builder = WebApplication.CreateBuilder(args);

// ─────────────────────────────────────────────────────────────
// 1) Registrar servicios (todo ANTES de Build)
// ─────────────────────────────────────────────────────────────

// Base de datos: SQL Server con Entity Framework Core.
// El nombre "DefaultConnection" tiene que coincidir con el de appsettings.
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection")));

// Repositorios (capa de datos) y servicios (capa de negocio). Primero lo más "profundo".
// builder.Services.AddScoped<IProductRepository, ProductRepository>();
// builder.Services.AddScoped<IProductService, ProductService>();

// CORS: qué frontends pueden llamar a la API. Los orígenes salen de appsettings (Cors:AllowedOrigins).
var allowedOrigins = builder.Configuration.GetSection("Cors:AllowedOrigins").Get<string[]>()
                     ?? new[] { "http://localhost:3000" };
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowFront", policy =>
        policy.WithOrigins(allowedOrigins)
              .AllowAnyMethod()
              .AllowAnyHeader()
              .AllowCredentials());   // para cookies (withCredentials en Axios)
});

// JWT: validación de tokens (sin usuarios todavía).
builder.Services.AddJwtAuthentication(builder.Configuration);

builder.Services.AddControllers();
builder.Services.AddSwaggerWithJwt();

var app = builder.Build();

// ─────────────────────────────────────────────────────────────
// 2) Pipeline de middlewares (el orden importa)
// ─────────────────────────────────────────────────────────────

app.UseMiddleware<ExceptionHandlingMiddleware>();   // temprano: atrapa errores de todo lo que sigue

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();   // → /swagger
}

app.UseCors("AllowFront");     // antes de autenticación (preflight OPTIONS sin token)
app.UseAuthentication();       // ¿quién sos?
app.UseAuthorization();        // ¿tenés permiso?

app.MapControllers();

app.Run();
