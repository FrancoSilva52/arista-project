using Arista.BusinessLayer.DTOs.Contenedores;

namespace Arista.BusinessLayer.Services;

public interface IMovimientoService
{
    Task<List<MovimientoDto>> ListarPorContenedorAsync(int contenedorId);
}
