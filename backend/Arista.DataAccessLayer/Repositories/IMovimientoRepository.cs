using Arista.DataAccessLayer.Models;

namespace Arista.DataAccessLayer.Repositories;

public interface IMovimientoRepository
{
    void Agregar(MovimientoContenedor movimiento);

    Task<List<MovimientoContenedor>> ListarPorContenedorAsync(int contenedorId);
}
