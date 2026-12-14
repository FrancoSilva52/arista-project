using Microsoft.EntityFrameworkCore;
using Arista.DataAccessLayer.Data;
using Arista.DataAccessLayer.Models;

namespace Arista.DataAccessLayer.Repositories;

public class MovimientoRepository : IMovimientoRepository
{
    private readonly AppDbContext _context;

    public MovimientoRepository(AppDbContext context)
    {
        _context = context;
    }

    public void Agregar(MovimientoContenedor movimiento)
    {
        _context.MovimientosContenedor.Add(movimiento);
    }

    public async Task<List<MovimientoContenedor>> ListarPorContenedorAsync(int contenedorId)
    {
        return await _context.MovimientosContenedor
            .AsNoTracking()
            .Where(m => m.ContenedorId == contenedorId)
            .OrderByDescending(m => m.Fecha)
            .ThenByDescending(m => m.Id)
            .Take(100)
            .ToListAsync();
    }
}
