
using Arista.DataAccessLayer.Models;

namespace Arista.DataAccessLayer.Repositories;

public interface IConfiguracionRepository
{
    Task<ConfiguracionSitio?> ObtenerAsync();

    Task<ConfiguracionSitio?> ObtenerParaEditarAsync();

    Task GuardarCambiosAsync();

}
