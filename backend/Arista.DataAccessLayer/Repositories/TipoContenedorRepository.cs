using Arista.DataAccessLayer.Data;
using Arista.DataAccessLayer.Models;
using Microsoft.EntityFrameworkCore;

namespace Arista.DataAccessLayer.Repositories;

public class TipoContenedorRepository : ITipoContenedorRepository
{
    private readonly AppDbContext _context;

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

    public async Task<TipoContenedor?> ObtenerPorIdAsync(int id) =>
        await _context.TiposContenedor
            .FirstOrDefaultAsync(t => t.Id == id);

    public async Task<bool> ExisteNombreAsync(string nombre, int? excluirId = null) =>
        await _context.TiposContenedor
            .AnyAsync(t => t.Nombre == nombre && t.Id != excluirId);

    public async Task<bool> TieneContenedoresAsync(int id) =>
        await _context.Contenedores
            .AnyAsync(c => c.TipoContenedorId == id);

    public async Task AgregarAsync(TipoContenedor tipo)
    {
        await _context.TiposContenedor.AddAsync(tipo);
        await _context.SaveChangesAsync();
    }

    public async Task BorrarAsync(TipoContenedor tipo)
    {
        _context.TiposContenedor.Remove(tipo);
        await _context.SaveChangesAsync();
    }

    public async Task GuardarCambiosAsync() =>
        await _context.SaveChangesAsync();
}
