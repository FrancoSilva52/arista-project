
using Arista.BusinessLayer.DTOs.Contenedores;
using Arista.Common.DTOs;
using Arista.DataAccessLayer.Models.Enums;

namespace Arista.BusinessLayer.Services;

public interface IContenedorService
{
    Task<ContenedorDetalleDto> ObtenerAsync(int id);

    Task<PagedResult<ContenedorListadoDto>> ListarPublicosAsync(ContenedorFiltroDto dto);

    Task<List<ContenedorSitemapDto>> ListarParaSitemapAsync();

    Task<PagedResult<ContenedorListadoDto>> ListarAdminAsync(int page, int pageSize);

    Task<List<ContenedorListadoDto>> ListarDestacadosAsync();

    Task<ContenedorDetalleDto> CrearAsync(CreateContenedorDto dto);

    Task ActualizarAsync(int id, UpdateContenedorDto dto, string usuario);

    Task EliminarAsync(int id);

    Task CambiarDisponibilidadAsync(int id, Disponibilidad disponibilidad, string? comentario, string usuario);

    Task CambiarDestacadoAsync(int id, bool destacado);
}
