using Arista.DataAccessLayer.Models;

namespace Arista.DataAccessLayer.Repositories;

public interface ITipoContenedorRepository
{
    // Obtiene la lista completa de tipos de contenedor.
    Task<List<TipoContenedor>> ListarAsync();

    // Comprueba si existe un tipo de contenedor con ese Id.
    Task<bool> ExisteAsync(int id);
}