using Arista.BusinessLayer.DTOs.Tipos;

namespace Arista.BusinessLayer.Services;

public interface ITipoContenedorService
{
    Task<List<TipoContenedorDto>> ListarAsync();

    Task<TipoContenedorDto> CrearAsync(TipoContenedorFormDto dto);

    Task ActualizarAsync(int id, TipoContenedorFormDto dto);

    Task EliminarAsync(int id);
}
