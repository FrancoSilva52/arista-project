using Arista.BusinessLayer.DTOs.Tipos;

namespace Arista.BusinessLayer.Services;

public interface ITipoContenedorService
{
    Task<List<TipoContenedorDto>> ListarAsync();
}