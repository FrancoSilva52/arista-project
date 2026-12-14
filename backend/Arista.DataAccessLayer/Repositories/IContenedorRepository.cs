using Arista.DataAccessLayer.Models;

namespace Arista.DataAccessLayer.Repositories;

public interface IContenedorRepository
{
    Task<Contenedor?> ObtenerPorIdAsync(int id);

    Task<(List<Contenedor> Items, int Total)> ListarPublicosAsync(int page, int pageSize);

    Task<(List<Contenedor> Items, int Total)> ListarAdminAsync(int page, int pageSize);

    Task AgregarAsync(Contenedor contenedor);

    Task GuardarCambiosAsync();

    Task<bool> ExisteAsync(int id);
}