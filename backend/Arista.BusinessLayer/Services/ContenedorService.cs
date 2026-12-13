using Arista.BusinessLayer.DTOs.Contenedores;
using Arista.BusinessLayer.Mappers;
using Arista.Common.DTOs;
using Arista.DataAccessLayer.Repositories;

namespace Arista.BusinessLayer.Services;

public class ContenedorService : IContenedorService
{
    private readonly IContenedorRepository _repository;
    private readonly ITipoContenedorRepository _tipoRepository;

    public ContenedorService(
        IContenedorRepository repository,
        ITipoContenedorRepository tipoRepository)
    {
        _repository = repository;
        _tipoRepository = tipoRepository;
    }

    public async Task<ContenedorDetalleDto> ObtenerAsync(int id)
    {
        var contenedor = await _repository.ObtenerPorIdAsync(id)
            ?? throw new KeyNotFoundException($"No existe el contenedor {id}");

        return ContenedorMapper.ToDetalleDto(contenedor);
    }

    public async Task<PagedResult<ContenedorListadoDto>> ListarPublicosAsync(int page, int pageSize)
    {
        if (page < 1) page = 1;
        if (pageSize < 1 || pageSize > 48) pageSize = 12;

        var (items, total) = await _repository.ListarPublicosAsync(page, pageSize);

        return new PagedResult<ContenedorListadoDto>
        {
            Items = items.Select(ContenedorMapper.ToListadoDto).ToList(),
            TotalCount = total,
            PageIndex = page,
            PageSize = pageSize
        };
    }
}
