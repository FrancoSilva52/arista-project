
using Arista.DataAccessLayer.Models;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace Arista.DataAccessLayer.Configurations;

public class TipoContenedorConfiguration : IEntityTypeConfiguration<TipoContenedor>
{
    public void Configure(EntityTypeBuilder<TipoContenedor> builder)
    {
        builder.ToTable("TiposContenedor");

        builder.HasKey(t => t.Id);

        builder.Property(t => t.Nombre)
            .IsRequired()
            .HasMaxLength(60);

        builder.HasIndex(t => t.Nombre)
            .IsUnique();

        builder.HasData(
            new TipoContenedor { Id = 1, Nombre = "Dry" },
            new TipoContenedor { Id = 2, Nombre = "High Cube" },
            new TipoContenedor { Id = 3, Nombre = "Reefer" },
            new TipoContenedor { Id = 4, Nombre = "Open Top" },
            new TipoContenedor { Id = 5, Nombre = "Oficina / Habitable" }
        );
    }
}