
using Arista.DataAccessLayer.Data;
using Arista.DataAccessLayer.Models;
using Microsoft.EntityFrameworkCore;

namespace Arista.DataAccessLayer.Repositories;

public class ConfiguracionRepository : IConfiguracionRepository
{
    private readonly AppDbContext _context;

    public ConfiguracionRepository(AppDbContext context)
    {
        _context = context;
    }

    public async Task<ConfiguracionSitio?> ObtenerAsync()
    {
        return await _context.ConfiguracionesSitio
            .AsNoTracking()
            .FirstOrDefaultAsync();
    }
}
