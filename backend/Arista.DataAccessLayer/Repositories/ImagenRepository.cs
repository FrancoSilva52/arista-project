using Arista.DataAccessLayer.Data;
using Arista.DataAccessLayer.Models;
using Microsoft.EntityFrameworkCore;

namespace Arista.DataAccessLayer.Repositories;

public class ImagenRepository : IImagenRepository
{
    private readonly AppDbContext _context;

    public ImagenRepository(AppDbContext context)
    {
        _context = context;
    }

    public async Task<List<ImagenContenedor>> ListarPorContenedorAsync(int contenedorId)
    {
        return await _context.ImagenesContenedor
            .Where(i => i.ContenedorId == contenedorId)
            .OrderBy(i => i.Orden)
            .ToListAsync();
    }

    public async Task<ImagenContenedor?> ObtenerPorIdAsync(int id)
    {
        return await _context.ImagenesContenedor
            .FirstOrDefaultAsync(i => i.Id == id);
    }

    public async Task<ImagenContenedor?> ObtenerAsync(int contenedorId, int imagenId)
    {
        return await _context.ImagenesContenedor
            .FirstOrDefaultAsync(i => i.Id == imagenId && i.ContenedorId == contenedorId);
    }

    public async Task AgregarAsync(ImagenContenedor imagen)
    {
        await _context.ImagenesContenedor.AddAsync(imagen);
        await _context.SaveChangesAsync();
    }

    public void Eliminar(ImagenContenedor imagen)
    {
        _context.ImagenesContenedor.Remove(imagen);
    }

    public async Task GuardarCambiosAsync()
    {
        await _context.SaveChangesAsync();
    }
}