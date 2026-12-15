using Arista.BusinessLayer.DTOs.Tipos;
using Arista.DataAccessLayer.Models;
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

    public async Task<TipoContenedorDto> CrearAsync(TipoContenedorFormDto dto)
    {
        var nombre = dto.Nombre.Trim();

        if (await _repository.ExisteNombreAsync(nombre))
            throw new ArgumentException($"Ya existe el tipo \"{nombre}\"");

        var tipo = new TipoContenedor { Nombre = nombre };

        await _repository.AgregarAsync(tipo);

        return new TipoContenedorDto
        {
            Id = tipo.Id,
            Nombre = tipo.Nombre
        };
    }

    public async Task ActualizarAsync(int id, TipoContenedorFormDto dto)
    {
        var tipo = await _repository.ObtenerPorIdAsync(id)
            ?? throw new KeyNotFoundException($"No existe el tipo {id}");

        var nombre = dto.Nombre.Trim();

        if (await _repository.ExisteNombreAsync(nombre, excluirId: id))
            throw new ArgumentException($"Ya existe el tipo \"{nombre}\"");

        tipo.Nombre = nombre;

        await _repository.GuardarCambiosAsync();
    }

    public async Task EliminarAsync(int id)
    {
        var tipo = await _repository.ObtenerPorIdAsync(id)
            ?? throw new KeyNotFoundException($"No existe el tipo {id}");

        if (await _repository.TieneContenedoresAsync(id))
            throw new ArgumentException("No se puede borrar: hay contenedores de este tipo. Cambiales el tipo primero.");

        await _repository.BorrarAsync(tipo);
    }
}
