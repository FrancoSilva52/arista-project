using Arista.BusinessLayer.DTOs.Contenedores;
using Arista.Common.DTOs;

namespace Arista.BusinessLayer.Services;

public interface IContenedorService
{
    Task<ContenedorDetalleDto> ObtenerAsync(int id);

    Task<PagedResult<ContenedorListadoDto>> ListarPublicosAsync(int page, int pageSize);
}