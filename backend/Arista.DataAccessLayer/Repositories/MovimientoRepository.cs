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
}
