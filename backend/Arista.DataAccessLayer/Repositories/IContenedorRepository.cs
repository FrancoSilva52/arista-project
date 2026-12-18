using Arista.DataAccessLayer.Filtros;
using Arista.DataAccessLayer.Models;

namespace Arista.DataAccessLayer.Repositories;

public interface IContenedorRepository
{
    Task<Contenedor?> ObtenerPorIdAsync(int id);

    Task<(List<Contenedor> Items, int Total)> ListarPublicosAsync(FiltroContenedores filtro, int page, int pageSize);

    Task<List<Contenedor>> ListarParaSitemapAsync();

    Task<(List<Contenedor> Items, int Total)> ListarAdminAsync(int page, int pageSize);


    Task AgregarAsync(Contenedor contenedor);

    Task GuardarCambiosAsync();

    Task<bool> ExisteAsync(int id);

    Task<int> ContarDestacadosAsync();

    // T1: consultas para la portada
    Task<List<Contenedor>> ListarDestacadosAsync(int cantidad);

    Task<List<Contenedor>> ListarUltimosAsync(int cantidad);
}
