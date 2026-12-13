using Arista.DataAccessLayer.Data;
using Arista.DataAccessLayer.Models;
using Microsoft.EntityFrameworkCore;

namespace Arista.DataAccessLayer.Repositories;

public class ContenedorRepository : IContenedorRepository
{
    private readonly AppDbContext _context;

    public ContenedorRepository(AppDbContext context)
    {
        _context = context;
    }

    public async Task<Contenedor?> ObtenerPorIdAsync(int id)
    {
        return await _context.Contenedores
            .Include(c => c.TipoContenedor)
            .Include(c => c.Imagenes.OrderBy(i => i.Orden))
            .FirstOrDefaultAsync(c => c.Id == id && c.Activo);
    }

    public async Task AgregarAsync(Contenedor contenedor)
    {
        await _context.Contenedores.AddAsync(contenedor);
        await _context.SaveChangesAsync();
    }

    public async Task GuardarCambiosAsync()
    {
        await _context.SaveChangesAsync();
    }

    public async Task<bool> ExisteAsync(int id)
    {
        return await _context.Contenedores
            .AnyAsync(c => c.Id == id && c.Activo);
    }
}