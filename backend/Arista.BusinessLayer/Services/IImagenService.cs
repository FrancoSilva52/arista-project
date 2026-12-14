using Arista.BusinessLayer.DTOs.Contenedores;

namespace Arista.BusinessLayer.Services;

public interface IImagenService
{
    Task<List<ImagenDto>> ListarPorContenedorAsync(int contenedorId);
    Task<ImagenDto> AgregarAsync(int contenedorId, string url, string publicId);
    Task EliminarAsync(int imagenId);

    Task MarcarPrincipalAsync(int contenedorId, int imagenId);

    Task ReordenarAsync(int contenedorId, List<int> ids);

    Task BorrarAsync(int contenedorId, int imagenId);
}