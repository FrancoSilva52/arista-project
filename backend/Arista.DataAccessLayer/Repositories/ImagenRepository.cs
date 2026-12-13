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
}