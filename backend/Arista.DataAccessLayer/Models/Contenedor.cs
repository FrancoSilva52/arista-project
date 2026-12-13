using Arista.DataAccessLayer.Models.Enums;

namespace Arista.DataAccessLayer.Models;

public class Contenedor
{
    public int Id { get; set; }
    public string Titulo { get; set; } = string.Empty;
    public string Slug { get; set; } = string.Empty;
    public string? Descripcion { get; set; }

    public int TipoContenedorId { get; set; }
    public TipoContenedor TipoContenedor { get; set; } = null!;

    public Medida Medida { get; set; }
    public string? MedidaDetalle { get; set; }
    public string? Capacidad { get; set; }                   // "76 m³ · 28.600 kg"
    public Condicion Condicion { get; set; }

    public Modalidad Modalidad { get; set; } = Modalidad.Venta;   // venta, alquiler o ambas
    public decimal? Precio { get; set; }                     // venta. null = "Consultar precio"
    public decimal? PrecioAlquilerMensual { get; set; }      // alquiler por mes. null = "Consultar"
    public Moneda Moneda { get; set; } = Moneda.USD;
    public string? Ubicacion { get; set; }
    public Disponibilidad Disponibilidad { get; set; } = Disponibilidad.Disponible;
    public bool Destacado { get; set; }

    public bool Activo { get; set; } = true;                 // baja lógica
    public DateTime FechaAlta { get; set; }
    public DateTime? FechaModificacion { get; set; }

    public List<ImagenContenedor> Imagenes { get; set; } = new();
    public List<MovimientoContenedor> Movimientos { get; set; } = new();
}