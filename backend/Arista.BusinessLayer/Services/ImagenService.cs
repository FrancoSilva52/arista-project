using Arista.BusinessLayer.DTOs.Contenedores;
using Arista.BusinessLayer.Mappers;
using Arista.DataAccessLayer.Repositories;

namespace Arista.BusinessLayer.Services;

public class ImagenService : IImagenService
{
    private readonly IImagenRepository _repository;

    public ImagenService(IImagenRepository repository)
    {
        _repository = repository;
    }

    public async Task<List<ImagenDto>> ListarPorContenedorAsync(int contenedorId)
    {
        var imagenes = await _repository.ListarPorContenedorAsync(contenedorId);
        return imagenes.Select(ContenedorMapper.ToDto).ToList();
    }
}