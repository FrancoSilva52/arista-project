using Arista.BusinessLayer.DTOs.Contenedores;
using Arista.BusinessLayer.Mappers;
using Arista.BusinessLayer.Services.Interfaces;
using Arista.DataAccessLayer.Models;
using Arista.DataAccessLayer.Repositories;

namespace Arista.BusinessLayer.Services;

public class ImagenService : IImagenService
{
    private readonly IImagenRepository _repository;
    private readonly IContenedorRepository _contenedorRepository;
    private readonly IImageStorageService _imageStorageService;

    public ImagenService(
        IImagenRepository repository,
        IContenedorRepository contenedorRepository,
        IImageStorageService imageStorageService)
    {
        _repository = repository;
        _contenedorRepository = contenedorRepository;
        _imageStorageService = imageStorageService;
    }

    public async Task<List<ImagenDto>> ListarPorContenedorAsync(int contenedorId)
    {
        var imagenes = await _repository.ListarPorContenedorAsync(contenedorId);
        return imagenes.Select(ContenedorMapper.ToDto).ToList();
    }

    public async Task<ImagenDto> AgregarAsync(int contenedorId, string url, string publicId)
    {
        var contenedor = await _contenedorRepository.ObtenerPorIdAsync(contenedorId)
            ?? throw new KeyNotFoundException($"No existe el contenedor {contenedorId}");

        if (string.IsNullOrWhiteSpace(url) || string.IsNullOrWhiteSpace(publicId))
            throw new ArgumentException("La URL y el PublicId son obligatorios.");

        var imagenes = await _repository.ListarPorContenedorAsync(contenedorId);

        var imagen = new ImagenContenedor
        {
            ContenedorId = contenedorId,
            Url = url,
            PublicId = publicId,
            Orden = imagenes.Count,
            EsPrincipal = imagenes.Count == 0
        };

        await _repository.AgregarAsync(imagen);

        return ContenedorMapper.ToDto(imagen);
    }

    public async Task EliminarAsync(int imagenId)
    {
        var imagen = await _repository.ObtenerPorIdAsync(imagenId)
            ?? throw new KeyNotFoundException($"No existe la imagen {imagenId}");

        // Primero eliminamos el archivo de Cloudinary.
        // Si falla, conservamos el registro en la base de datos.
        await _imageStorageService.EliminarImagenAsync(imagen.PublicId);

        var eraPrincipal = imagen.EsPrincipal;
        var imagenes = await _repository.ListarPorContenedorAsync(imagen.ContenedorId);

        _repository.Eliminar(imagen);

        var restantes = imagenes
            .Where(i => i.Id != imagenId)
            .OrderBy(i => i.Orden)
            .ToList();

        for (var i = 0; i < restantes.Count; i++)
        {
            restantes[i].Orden = i;

            if (eraPrincipal)
                restantes[i].EsPrincipal = i == 0;
        }

        await _repository.GuardarCambiosAsync();
    }

    public async Task MarcarPrincipalAsync(int contenedorId, int imagenId)
    {
        var imagenes = await _repository.ListarPorContenedorAsync(contenedorId);
        if (!imagenes.Any(i => i.Id == imagenId))
            throw new KeyNotFoundException("La foto no existe en este contenedor");

        foreach (var i in imagenes)
            i.EsPrincipal = i.Id == imagenId;

        await _repository.GuardarCambiosAsync();
    }

    public async Task ReordenarAsync(int contenedorId, List<int> ids)
    {
        var imagenes = await _repository.ListarPorContenedorAsync(contenedorId);

        var actuales = imagenes.Select(i => i.Id).OrderBy(x => x);
        if (!actuales.SequenceEqual(ids.OrderBy(x => x)))
            throw new ArgumentException("La lista no coincide con las fotos del contenedor");

        for (var posicion = 0; posicion < ids.Count; posicion++)
            imagenes.First(i => i.Id == ids[posicion]).Orden = posicion;

        await _repository.GuardarCambiosAsync();
    }

    public async Task BorrarAsync(int contenedorId, int imagenId)
    {
        _ = await _repository.ObtenerAsync(contenedorId, imagenId)
            ?? throw new KeyNotFoundException("La foto no existe en este contenedor");

        await EliminarAsync(imagenId);
    }
}
