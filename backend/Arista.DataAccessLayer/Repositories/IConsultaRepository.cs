using Arista.DataAccessLayer.Models;

namespace Arista.DataAccessLayer.Repositories;

public interface IConsultaRepository
{
    Task AgregarAsync(Consulta consulta);
}
