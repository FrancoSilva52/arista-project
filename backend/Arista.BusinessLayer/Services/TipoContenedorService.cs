using Arista.BusinessLayer.DTOs.Tipos;
using Arista.DataAccessLayer.Repositories;

namespace Arista.BusinessLayer.Services;

public class TipoContenedorService : ITipoContenedorService
{
    private readonly ITipoContenedorRepository _repository;

    public TipoContenedorService(ITipoContenedorRepository repository)
    {
        _repository = repository;
    }

    public async Task<List<TipoContenedorDto>> ListarAsync()
    {
        var tipos = await _repository.ListarAsync();

        return tipos.Select(t => new TipoContenedorDto
        {
            Id = t.Id,
            Nombre = t.Nombre
        }).ToList();
    }
}