using Arista.DataAccessLayer.Models;

namespace Arista.DataAccessLayer.Repositories;

public interface ITipoContenedorRepository
{
    Task<List<TipoContenedor>> ListarAsync();

    Task<bool> ExisteAsync(int id);

    Task<TipoContenedor?> ObtenerPorIdAsync(int id);

    Task<bool> ExisteNombreAsync(string nombre, int? excluirId = null);

    Task<bool> TieneContenedoresAsync(int id);

    Task AgregarAsync(TipoContenedor tipo);

    Task BorrarAsync(TipoContenedor tipo);

    Task GuardarCambiosAsync();
}
