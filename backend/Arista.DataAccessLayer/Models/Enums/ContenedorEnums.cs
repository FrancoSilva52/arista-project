
namespace Arista.DataAccessLayer.Models.Enums;

public enum Medida
{
    Pies20 = 1,
    Pies40 = 2,
    Pies40HC = 3,
    Otra = 99
}

public enum Condicion
{
    Nuevo = 1,
    Usado = 2,
    Reacondicionado = 3
}

public enum Modalidad
{
    Venta = 1,
    Alquiler = 2,
    Ambas = 3       // se vende, se alquila o las dos
}

public enum Disponibilidad
{
    Disponible = 1,
    Reservado = 2,
    Alquilado = 3,
    Vendido = 4
}

public enum Moneda
{
    USD = 1,
    ARS = 2
}

public enum TipoConsulta
{
    Consulta = 1,
    Cotizacion = 2    // HU-21
}

public enum EstadoConsulta
{
    Nueva = 1,
    EnProceso = 2,
    Respondida = 3,
    Cerrada = 4      // HU-22

}

public enum TipoEvento
{
    Visita = 1,
    ClicWhatsApp = 2  // HU-23 (Etapa 2)
}
