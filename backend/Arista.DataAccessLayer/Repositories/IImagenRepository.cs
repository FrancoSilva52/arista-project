using Arista.DataAccessLayer.Models;

namespace Arista.DataAccessLayer.Repositories;

public interface IImagenRepository
{
    Task<List<ImagenContenedor>> ListarPorContenedorAsync(int contenedorId);
}