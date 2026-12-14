using Arista.BusinessLayer.DTOs.Contenedores;
using Arista.DataAccessLayer.Repositories;

namespace Arista.BusinessLayer.Services;

public class MovimientoService : IMovimientoService
{
    private readonly IMovimientoRepository _repository;
    private readonly IContenedorRepository _contenedorRepository;

    public MovimientoService(IMovimientoRepository repository, IContenedorRepository contenedorRepository)
    {
        _repository = repository;
        _contenedorRepository = contenedorRepository;
    }

    public async Task<List<MovimientoDto>> ListarPorContenedorAsync(int contenedorId)
    {
        if (await _contenedorRepository.ObtenerPorIdAsync(contenedorId) is null)
            throw new KeyNotFoundException($"No existe el contenedor {contenedorId}");

        var movimientos = await _repository.ListarPorContenedorAsync(contenedorId);

        return movimientos.Select(m => new MovimientoDto
        {
            Id = m.Id,
            DisponibilidadAnterior = m.DisponibilidadAnterior?.ToString(),
            DisponibilidadNueva = m.DisponibilidadNueva.ToString(),
            Comentario = m.Comentario,
            Usuario = m.Usuario,
            Fecha = DateTime.SpecifyKind(m.Fecha, DateTimeKind.Utc)
        }).ToList();
    }
}
