using Arista.DataAccessLayer.Models;
using Arista.DataAccessLayer.Models.Enums;

namespace Arista.DataAccessLayer.Repositories;

public interface IConsultaRepository
{
    Task AgregarAsync(Consulta consulta);

    Task<(List<Consulta> Items, int Total)> ListarAsync(EstadoConsulta? estado, TipoConsulta? tipo, int page, int pageSize);

    Task<Consulta?> ObtenerPorIdAsync(int id);

    Task<int> ContarNuevasAsync();

    Task GuardarCambiosAsync();
}
