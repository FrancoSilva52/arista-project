using Arista.DataAccessLayer.Models;

namespace Arista.DataAccessLayer.Repositories;

public interface IImagenRepository
{
    Task<List<ImagenContenedor>> ListarPorContenedorAsync(int contenedorId);
    Task<ImagenContenedor?> ObtenerPorIdAsync(int id);

    Task<ImagenContenedor?> ObtenerAsync(int contenedorId, int imagenId);
    Task AgregarAsync(ImagenContenedor imagen);
    void Eliminar(ImagenContenedor imagen);
    Task GuardarCambiosAsync();
}