
using Microsoft.EntityFrameworkCore;
using Arista.DataAccessLayer.Data;
using Arista.DataAccessLayer.Models;

namespace Arista.DataAccessLayer.Repositories;

public class TipoContenedorRepository : ITipoContenedorRepository
{
    private readonly AppDbContext _context;

    // Inyección por constructor: .NET nos pasa el DbContext ya armado.
    public TipoContenedorRepository(AppDbContext context)
    {
        _context = context;
    }

    public async Task<List<TipoContenedor>> ListarAsync()
    {
        return await _context.TiposContenedor
            .AsNoTracking()
            .OrderBy(t => t.Nombre)
            .ToListAsync();
    }

    public async Task<bool> ExisteAsync(int id)
    {
        return await _context.TiposContenedor
            .AnyAsync(t => t.Id == id);
    }
}
