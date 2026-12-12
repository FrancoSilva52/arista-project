using Arista.BusinessLayer.DTOs.Contenedores;
using Arista.BusinessLayer.Mappers;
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
}