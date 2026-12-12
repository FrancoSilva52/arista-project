using Arista.BusinessLayer.DTOs.Contenedores;

namespace Arista.BusinessLayer.Services;

public interface IContenedorService
{
    Task<ContenedorDetalleDto> ObtenerAsync(int id);
}