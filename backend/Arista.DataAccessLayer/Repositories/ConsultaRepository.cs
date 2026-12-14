using Arista.DataAccessLayer.Data;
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
}
