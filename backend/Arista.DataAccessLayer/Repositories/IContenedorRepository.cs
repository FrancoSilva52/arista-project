using Arista.DataAccessLayer.Models;

namespace Arista.DataAccessLayer.Repositories;

public interface IContenedorRepository
{
    Task<Contenedor?> ObtenerPorIdAsync(int id);

    Task AgregarAsync(Contenedor contenedor);

    Task GuardarCambiosAsync();

    Task<bool> ExisteAsync(int id);
}