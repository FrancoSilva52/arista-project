using Arista.DataAccessLayer.Data;
using Arista.DataAccessLayer.Models;
using Arista.DataAccessLayer.Models.Enums;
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

    public async Task<(List<Contenedor> Items, int Total)> ListarPublicosAsync(int page, int pageSize)
    {
        var query = _context.Contenedores
            .AsNoTracking()
            .Where(c => c.Activo
                     && c.Disponibilidad != Disponibilidad.Vendido
                     && c.Disponibilidad != Disponibilidad.Alquilado);

        var total = await query.CountAsync();

        var items = await query
            .Include(c => c.TipoContenedor)
            .Include(c => c.Imagenes.Where(i => i.EsPrincipal))
            .OrderByDescending(c => c.FechaAlta)
            .ThenByDescending(c => c.Id)
            .Skip((page - 1) * pageSize)
            .Take(pageSize)
            .ToListAsync();

        return (items, total);
    }

    public async Task<(List<Contenedor> Items, int Total)> ListarAdminAsync(int page, int pageSize)
    {
        var query = _context.Contenedores.AsNoTracking().Where(c => c.Activo);

        var total = await query.CountAsync();

        var items = await query
            .Include(c => c.TipoContenedor)
            .Include(c => c.Imagenes.Where(i => i.EsPrincipal))
            .OrderByDescending(c => c.FechaModificacion ?? c.FechaAlta)
            .ThenByDescending(c => c.Id)
            .Skip((page - 1) * pageSize)
            .Take(pageSize)
            .ToListAsync();

        return (items, total);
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