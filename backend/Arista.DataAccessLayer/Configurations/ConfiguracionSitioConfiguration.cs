
using Arista.DataAccessLayer.Models;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace Arista.DataAccessLayer.Configurations;

public class ConfiguracionSitioConfiguration : IEntityTypeConfiguration<ConfiguracionSitio>
{
    public void Configure(EntityTypeBuilder<ConfiguracionSitio> builder)
    {
        builder.ToTable("ConfiguracionSitio");

        builder.HasKey(c => c.Id);

        builder.Property(c => c.NombreSitio)
            .IsRequired()
            .HasMaxLength(150);

        builder.Property(c => c.Descripcion)
            .HasMaxLength(1000);

        builder.Property(c => c.Telefono)
            .HasMaxLength(30);

        builder.Property(c => c.WhatsApp)
            .HasMaxLength(30);

         builder.Property(c => c.WhatsAppMensaje)
            .HasMaxLength(500);

         builder.Property(c => c.TiempoRespuesta)
            .HasMaxLength(250);

        builder.Property(c => c.Email)
            .HasMaxLength(150);

        builder.Property(c => c.Direccion)
            .HasMaxLength(250);

        builder.Property(c => c.HorarioAtencion)
            .HasMaxLength(250);

        builder.Property(c => c.LogoUrl)
            .HasMaxLength(500);

        builder.Property(c => c.FechaModificacion)
            .IsRequired();

        // Fila inicial de configuración del sitio
        builder.HasData(new ConfiguracionSitio
        {
            Id = 1,
            NombreSitio = "Arista",
            Descripcion = "Venta y alquiler de contenedores",
            FechaModificacion = new DateTime(2026, 1, 1)
        });
    }
}
