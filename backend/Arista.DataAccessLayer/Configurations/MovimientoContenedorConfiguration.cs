using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Arista.DataAccessLayer.Models;

namespace Arista.DataAccessLayer.Configurations;

public class MovimientoContenedorConfiguration : IEntityTypeConfiguration<MovimientoContenedor>
{
    public void Configure(EntityTypeBuilder<MovimientoContenedor> builder)
    {
        builder.ToTable("MovimientosContenedor");
        builder.Property(m => m.DisponibilidadAnterior).HasConversion<string>().HasMaxLength(20);
        builder.Property(m => m.DisponibilidadNueva).HasConversion<string>().HasMaxLength(20);
        builder.Property(m => m.Comentario).HasMaxLength(300);
        builder.Property(m => m.Usuario).IsRequired().HasMaxLength(120);

        builder.HasIndex(m => new { m.ContenedorId, m.Fecha });

        builder.HasOne(m => m.Contenedor)
               .WithMany(c => c.Movimientos)
               .HasForeignKey(m => m.ContenedorId)
               .OnDelete(DeleteBehavior.Cascade);
    }
}
