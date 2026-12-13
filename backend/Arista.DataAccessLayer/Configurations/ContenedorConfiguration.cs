using Arista.DataAccessLayer.Models;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace Arista.DataAccessLayer.Configurations;

public class ContenedorConfiguration : IEntityTypeConfiguration<Contenedor>
{
    public void Configure(EntityTypeBuilder<Contenedor> builder)
    {
        builder.ToTable("Contenedores");

        builder.HasKey(c => c.Id);

        builder.Property(c => c.Titulo)
            .IsRequired()
            .HasMaxLength(120);

        builder.Property(c => c.Slug)
            .IsRequired()
            .HasMaxLength(160);

        builder.Property(c => c.Descripcion)
            .HasMaxLength(4000);

        builder.Property(c => c.MedidaDetalle)
            .HasMaxLength(100);

        builder.Property(c => c.Capacidad)
            .HasMaxLength(60);

        builder.Property(c => c.Ubicacion)
            .HasMaxLength(120);

        builder.Property(c => c.Precio)
            .HasPrecision(18, 2);

        builder.Property(c => c.PrecioAlquilerMensual)
            .HasPrecision(18, 2);

        builder.Property(c => c.Medida)
            .HasConversion<string>()
            .HasMaxLength(20);

        builder.Property(c => c.Condicion)
            .HasConversion<string>()
            .HasMaxLength(20);

        builder.Property(c => c.Modalidad)
            .HasConversion<string>()
            .HasMaxLength(20);

        builder.Property(c => c.Moneda)
            .HasConversion<string>()
            .HasMaxLength(3);

        builder.Property(c => c.Disponibilidad)
            .HasConversion<string>()
            .HasMaxLength(20);

        builder.HasOne(c => c.TipoContenedor)
            .WithMany(t => t.Contenedores)
            .HasForeignKey(c => c.TipoContenedorId)
            .OnDelete(DeleteBehavior.Restrict);
    }
}