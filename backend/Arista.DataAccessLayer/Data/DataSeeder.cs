
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Arista.DataAccessLayer.Models;
using Arista.DataAccessLayer.Models.Enums;

namespace Arista.DataAccessLayer.Data;

public static class DataSeeder
{
    /// <summary>
    /// Carga un contenedor de ejemplo si DataSeed:Enabled = true
    /// y la tabla está vacía.
    /// </summary>
    public static async Task UseInitialDataSeedAsync(
        this IServiceProvider services,
        IConfiguration configuration)
    {
        if (!bool.TryParse(configuration["DataSeed:Enabled"], out var enabled) || !enabled)
            return;

        using var scope = services.CreateScope();
        var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();

        if (await db.Contenedores.AnyAsync())
            return;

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

        await db.SaveChangesAsync();
    }
}
