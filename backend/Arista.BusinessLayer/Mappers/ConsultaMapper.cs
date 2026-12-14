using Arista.BusinessLayer.DTOs.Consultas;
using Arista.BusinessLayer.Services;
using Arista.DataAccessLayer.Models;

namespace Arista.BusinessLayer.Mappers;

public static class ConsultaMapper
{
    public static ConsultaListadoDto ToListadoDto(Consulta c) => Llenar(new ConsultaListadoDto(), c);

    public static ConsultaDetalleDto ToDetalleDto(Consulta c)
    {
        var dto = Llenar(new ConsultaDetalleDto(), c);
        dto.ContenedorId = c.ContenedorId;
        dto.ContenedorTitulo = c.Contenedor?.Titulo;
        dto.LocalidadEntrega = c.LocalidadEntrega;
        dto.PlazoAlquilerMeses = c.PlazoAlquilerMeses;
        dto.FechaEstimada = c.FechaEstimada;
        dto.Mensaje = c.Mensaje;
        dto.Responsable = c.Responsable;
        dto.NotaInterna = c.NotaInterna;
        return dto;
    }

    private static string Producto(Consulta c)
    {
        if (c.Contenedor is not null) return c.Contenedor.Titulo;
        var partes = new List<string>();
        if (c.TipoContenedor is not null) partes.Add(c.TipoContenedor.Nombre);
        if (c.Medida is not null) partes.Add(ContenedorMapper.MedidaTexto(c.Medida.Value));
        return partes.Count > 0 ? string.Join(" · ", partes) : "General";
    }

    private static T Llenar<T>(T dto, Consulta c) where T : ConsultaListadoDto
    {
        dto.Id = c.Id;
        dto.Numero = ConsultaService.Numero(c.Tipo, c.Id);
        dto.Tipo = c.Tipo.ToString();
        dto.Estado = c.Estado.ToString();
        dto.Fecha = DateTime.SpecifyKind(c.Fecha, DateTimeKind.Utc);
        dto.Nombre = c.Nombre;
        dto.Email = c.Email;
        dto.Telefono = c.Telefono;
        dto.Producto = Producto(c);
        dto.Modalidad = c.Modalidad?.ToString();
        dto.Cantidad = c.Cantidad;
        return dto;
    }
}
