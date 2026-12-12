using Arista.DataAccessLayer.Models;

namespace Arista.DataAccessLayer.Repositories;

public interface ITipoContenedorRepository
{
    Task<List<TipoContenedor>> ListarAsync();

    Task<bool> ExisteAsync(int id);
}