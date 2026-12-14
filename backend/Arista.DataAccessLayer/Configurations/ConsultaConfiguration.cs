
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Arista.DataAccessLayer.Models;

namespace Arista.DataAccessLayer.Configurations;

public class ConsultaConfiguration : IEntityTypeConfiguration<Consulta>
{
    public void Configure(EntityTypeBuilder<Consulta> builder)
    {
        builder.ToTable("Consultas");

        builder.Property(c => c.Tipo).HasConversion<string>().HasMaxLength(20);
        builder.Property(c => c.Medida).HasConversion<string>().HasMaxLength(20);
        builder.Property(c => c.Modalidad).HasConversion<string>().HasMaxLength(20);
        builder.Property(c => c.Estado).HasConversion<string>().HasMaxLength(20);

        builder.Property(c => c.LocalidadEntrega).HasMaxLength(120);
        builder.Property(c => c.Nombre).IsRequired().HasMaxLength(80);
        builder.Property(c => c.Email).HasMaxLength(120);
        builder.Property(c => c.Telefono).HasMaxLength(30);
        builder.Property(c => c.Mensaje).HasMaxLength(1000);
        builder.Property(c => c.Responsable).HasMaxLength(80);
        builder.Property(c => c.NotaInterna).HasMaxLength(1000);

        builder.HasIndex(c => new { c.Estado, c.Fecha });

        builder.HasOne(c => c.Contenedor)
            .WithMany()
            .HasForeignKey(c => c.ContenedorId)
            .OnDelete(DeleteBehavior.SetNull);

        builder.HasOne(c => c.TipoContenedor)
            .WithMany()
            .HasForeignKey(c => c.TipoContenedorId)
            .OnDelete(DeleteBehavior.SetNull);
    }
}
