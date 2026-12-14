using System.Text.Json.Serialization;
using Arista.BusinessLayer.Extensions;
using Arista.DataAccessLayer.Extensions;
using Arista.PresentationLayer.Extensions;
using Arista.PresentationLayer.Middlewares;
using Arista.DataAccessLayer.Data;

var builder = WebApplication.CreateBuilder(args);

// Configuración, como en GO: appsettings.json (se sube, sin valores reales) y después
// appsettings.{Entorno}.json (en tu compu, appsettings.Development.json: NO se sube).
// Las variables de entorno van al final y pisan todo: así se configura la API publicada.
builder
    .Configuration.AddJsonFile(
        $"appsettings.{builder.Environment.EnvironmentName}.json",
        optional: true,
        reloadOnChange: false
    )
    .AddEnvironmentVariables();

// ─────────────────────────────────────────────────────────────
// 1) Registrar servicios (todo ANTES de Build)
// ─────────────────────────────────────────────────────────────

// Cada capa registra lo suyo con un método de extensión (primero lo más "profundo").
builder.Services.AddDataAccessLayer(builder.Configuration);   // DbContext (SQL Server) y repositorios
builder.Services.AddBusinessLayer();                          // servicios

// CORS: qué frontends pueden llamar a la API (Cors:AllowedOrigins; en tu compu, http://localhost:3000).
var allowedOrigins = builder.Configuration.GetSection("Cors:AllowedOrigins").Get<string[]>() ?? [];
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowFront", policy =>
        policy.WithOrigins(allowedOrigins)
              .AllowAnyMethod()
              .AllowAnyHeader()
              .AllowCredentials());   // para cookies (withCredentials en Axios)
});

builder.Services.AddJwtAuthentication(builder.Configuration);

builder.Services.AddControllers()
    .AddJsonOptions(o => o.JsonSerializerOptions.Converters.Add(new JsonStringEnumConverter()));
builder.Services.AddSwaggerWithJwt();

var app = builder.Build();

await app.Services.SeedAdminAsync(app.Configuration);
await app.Services.UseInitialDataSeedAsync(app.Configuration);

// ─────────────────────────────────────────────────────────────
// 2) Pipeline de middlewares (el orden importa)
// ─────────────────────────────────────────────────────────────

app.UseMiddleware<ExceptionHandlingMiddleware>();   // temprano: atrapa errores de todo lo que sigue

    app.UseSwagger();
    app.UseSwaggerUI();   // → /swagger

app.UseCors("AllowFront");     // antes de autenticación (preflight OPTIONS sin token)
app.UseAuthentication();       // ¿quién sos?
app.UseAuthorization();        // ¿tenés permiso?

app.MapControllers();

app.Run();
