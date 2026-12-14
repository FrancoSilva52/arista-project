
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Arista.DataAccessLayer.Models;
using Arista.DataAccessLayer.Models.Enums;

namespace Arista.DataAccessLayer.Data;

public static class DataSeeder
{
    public const string RolAdmin = "Admin";

    public static async Task SeedAdminAsync(
        this IServiceProvider services,
        IConfiguration configuration)
    {
        var email = configuration["Admin:Email"];
        var password = configuration["Admin:Password"];

        if (string.IsNullOrWhiteSpace(email) ||
            string.IsNullOrWhiteSpace(password))
            return;

        using var scope = services.CreateScope();

        var roleManager = scope.ServiceProvider
            .GetRequiredService<RoleManager<IdentityRole>>();

        var userManager = scope.ServiceProvider
            .GetRequiredService<UserManager<Usuario>>();

        if (!await roleManager.RoleExistsAsync(RolAdmin))
        {
            var crearRolResultado =
                await roleManager.CreateAsync(new IdentityRole(RolAdmin));

            if (!crearRolResultado.Succeeded)
                throw new InvalidOperationException(
                    "No se pudo crear el rol Admin: " +
                    string.Join(", ", crearRolResultado.Errors.Select(e => e.Description)));
        }

        var admin = await userManager.FindByEmailAsync(email);

        if (admin is null)
        {
            admin = new Usuario
            {
                UserName = email,
                Email = email,
                Nombre = "Administrador",
                EmailConfirmed = true
            };

            var crearResultado =
                await userManager.CreateAsync(admin, password);

            if (!crearResultado.Succeeded)
                throw new InvalidOperationException(
                    "No se pudo crear el admin: " +
                    string.Join(", ", crearResultado.Errors.Select(e => e.Description)));
        }

        if (!await userManager.IsInRoleAsync(admin, RolAdmin))
        {
            var asignarRolResultado =
                await userManager.AddToRoleAsync(admin, RolAdmin);

            if (!asignarRolResultado.Succeeded)
                throw new InvalidOperationException(
                    "No se pudo asignar el rol Admin: " +
                    string.Join(", ", asignarRolResultado.Errors.Select(e => e.Description)));
        }
    }

    public static async Task UseInitialDataSeedAsync(
        this IServiceProvider services,
        IConfiguration configuration)
    {
        if (!bool.TryParse(configuration["DataSeed:Enabled"], out var enabled) || !enabled)
            return;

        using var scope = services.CreateScope();
        var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();

        if (!await db.Contenedores.AnyAsync())
        {
            db.Contenedores.Add(new Contenedor
            {
                Titulo = "Contenedor 40' High Cube usado",
                Slug = "contenedor-40-high-cube-usado",
                Descripcion = "Estructura sana, puertas con burletes nuevos. Ideal para depósito.",
                TipoContenedorId = 2,
                Medida = Medida.Pies40HC,
                Capacidad = "76 m³ · 28.600 kg",
                Condicion = Condicion.Usado,
                Modalidad = Modalidad.Ambas,
                Precio = 3200,
                PrecioAlquilerMensual = 180,
                Moneda = Moneda.USD,
                Ubicacion = "Buenos Aires",
                FechaAlta = DateTime.UtcNow
            });
        }

        if (!await db.Consultas.AnyAsync())
        {
            db.Consultas.AddRange(
                new Consulta
                {
                    Tipo = TipoConsulta.Cotizacion, TipoContenedorId = 2, Medida = Medida.Pies40HC,
                    Modalidad = Modalidad.Alquiler, Cantidad = 2, LocalidadEntrega = "Rosario, Santa Fe",
                    PlazoAlquilerMeses = 6, Nombre = "Laura Gómez", Email = "laura@example.com", Fecha = DateTime.UtcNow
                },
                new Consulta
                {
                    Tipo = TipoConsulta.Consulta, Nombre = "Pedro Ruiz", Telefono = "11 5555-0000",
                    Mensaje = "¿Hacen envíos a Córdoba?", Fecha = DateTime.UtcNow.AddDays(-1)
                });
        }

        await db.SaveChangesAsync();
    }
}
