using Arista.BusinessLayer.DTOs.Contenedores;

namespace Arista.BusinessLayer.Services;

public interface IImagenService
{
    Task<List<ImagenDto>> ListarPorContenedorAsync(int contenedorId);
}