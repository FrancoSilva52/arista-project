using System.ComponentModel.DataAnnotations;
using Arista.DataAccessLayer.Models.Enums;

namespace Arista.BusinessLayer.DTOs.Contenedores;

public abstract class ContenedorFormDto
{
    [Required(ErrorMessage = "El título es obligatorio")]
    [StringLength(120, MinimumLength = 5, ErrorMessage = "El título tiene que tener entre 5 y 120 caracteres")]
    public string Titulo { get; set; } = string.Empty;

    [StringLength(4000)]
    public string? Descripcion { get; set; }

    [Range(1, int.MaxValue, ErrorMessage = "Elegí un tipo de contenedor")]
    public int TipoContenedorId { get; set; }

    [EnumDataType(typeof(Medida), ErrorMessage = "Medida inválida")]
    public Medida Medida { get; set; }

    [StringLength(100)]
    public string? MedidaDetalle { get; set; }

    [StringLength(60)]
    public string? Capacidad { get; set; }

    [EnumDataType(typeof(Condicion), ErrorMessage = "Condición inválida")]
    public Condicion Condicion { get; set; }

    [EnumDataType(typeof(Modalidad), ErrorMessage = "Modalidad inválida")]
    public Modalidad Modalidad { get; set; } = Modalidad.Venta;

    [Range(1, 100_000_000, ErrorMessage = "El precio tiene que ser mayor a 0")]
    public decimal? Precio { get; set; }

    [Range(1, 100_000_000, ErrorMessage = "El precio de alquiler tiene que ser mayor a 0")]
    public decimal? PrecioAlquilerMensual { get; set; }

    [EnumDataType(typeof(Moneda), ErrorMessage = "Moneda inválida")]
    public Moneda Moneda { get; set; } = Moneda.USD;

    [StringLength(120)]
    public string? Ubicacion { get; set; }

    [EnumDataType(typeof(Disponibilidad), ErrorMessage = "Disponibilidad inválida")]
    public Disponibilidad Disponibilidad { get; set; } = Disponibilidad.Disponible;
}
