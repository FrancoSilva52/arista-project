using Arista.BusinessLayer.DTOs.Contenedores;
using Arista.DataAccessLayer.Models;
using Arista.DataAccessLayer.Models.Enums;

namespace Arista.BusinessLayer.Mappers;

public static class ContenedorMapper
{
    public static string MedidaTexto(Medida medida) => medida switch
    {
        Medida.Pies20 => "20'",
        Medida.Pies40 => "40'",
        Medida.Pies40HC => "40' HC",
        _ => "Otra"
    };

     public static ImagenDto ToDto(ImagenContenedor i) => new()
    {
        Id = i.Id,
        Url = i.Url,
        PublicId = i.PublicId,
        Orden = i.Orden,
        EsPrincipal = i.EsPrincipal
    };
    public static ContenedorListadoDto ToListadoDto(Contenedor c) =>
        Llenar(new ContenedorListadoDto(), c);

    public static ContenedorDetalleDto ToDetalleDto(Contenedor c)
    {
        var dto = Llenar(new ContenedorDetalleDto(), c);
        dto.Descripcion = c.Descripcion;
        dto.MedidaDetalle = c.MedidaDetalle;
        dto.Capacidad = c.Capacidad;
        dto.Ubicacion = c.Ubicacion;
        dto.Imagenes = c.Imagenes
            .OrderBy(i => i.Orden)
            .Select(ToDto)
            .ToList();

        return dto;
    }

    private static T Llenar<T>(T dto, Contenedor c)
        where T : ContenedorListadoDto
    {
        dto.Id = c.Id;
        dto.Titulo = c.Titulo;
        dto.Slug = c.Slug;
        dto.TipoContenedorId = c.TipoContenedorId;
        dto.Tipo = c.TipoContenedor?.Nombre ?? string.Empty;
        dto.Medida = c.Medida.ToString();
        dto.MedidaTexto = MedidaTexto(c.Medida);
        dto.Condicion = c.Condicion.ToString();
        dto.Modalidad = c.Modalidad.ToString();
        dto.Precio = c.Precio;
        dto.PrecioAlquilerMensual = c.PrecioAlquilerMensual;
        dto.Moneda = c.Moneda.ToString();
        dto.Disponibilidad = c.Disponibilidad.ToString();
        dto.Destacado = c.Destacado;
        dto.ImagenPrincipalUrl = c.Imagenes
            .FirstOrDefault(i => i.EsPrincipal)?.Url;

        return dto;
    }
}