using Microsoft.EntityFrameworkCore;
using Arista.DataAccessLayer.Data;
using Arista.DataAccessLayer.Models.Enums;
using Arista.DataAccessLayer.Models;

namespace Arista.DataAccessLayer.Repositories;

public class ConsultaRepository : IConsultaRepository
{
    private readonly AppDbContext _context;

    public ConsultaRepository(AppDbContext context)
    {
        _context = context;
    }

    public async Task AgregarAsync(Consulta consulta)
    {
        await _context.Consultas.AddAsync(consulta);
        await _context.SaveChangesAsync();
    }

    public async Task<(List<Consulta> Items, int Total)> ListarAsync(
        EstadoConsulta? estado, TipoConsulta? tipo, int page, int pageSize)
    {
        var query = _context.Consultas.AsNoTracking().AsQueryable();

        if (estado is not null) query = query.Where(c => c.Estado == estado);
        if (tipo is not null) query = query.Where(c => c.Tipo == tipo);

        var total = await query.CountAsync();

        var items = await query
            .Include(c => c.TipoContenedor)
            .Include(c => c.Contenedor)
            .OrderBy(c => c.Estado == EstadoConsulta.Nueva ? 0 : 1)
            .ThenByDescending(c => c.Fecha)
            .ThenByDescending(c => c.Id)
            .Skip((page - 1) * pageSize)
            .Take(pageSize)
            .ToListAsync();

        return (items, total);
    }

    public async Task<Consulta?> ObtenerPorIdAsync(int id)
    {
        return await _context.Consultas
            .Include(c => c.TipoContenedor)
            .Include(c => c.Contenedor)
            .FirstOrDefaultAsync(c => c.Id == id);
    }

    public async Task<int> ContarNuevasAsync()
    {
        return await _context.Consultas.CountAsync(c => c.Estado == EstadoConsulta.Nueva);
    }

    public async Task GuardarCambiosAsync()
    {
        await _context.SaveChangesAsync();
    }
}
