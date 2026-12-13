using Arista.DataAccessLayer.Models;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace Arista.DataAccessLayer.Configurations;

public class ImagenContenedorConfiguration : IEntityTypeConfiguration<ImagenContenedor>
{
    public void Configure(EntityTypeBuilder<ImagenContenedor> builder)
    {
        builder.ToTable("ImagenesContenedor");

        builder.HasKey(i => i.Id);

        builder.Property(i => i.Url)
            .IsRequired()
            .HasMaxLength(500);

        builder.Property(i => i.PublicId)
            .IsRequired()
            .HasMaxLength(200);

        builder.HasOne(i => i.Contenedor)
            .WithMany(c => c.Imagenes)
            .HasForeignKey(i => i.ContenedorId)
            .OnDelete(DeleteBehavior.Cascade);
    }
}