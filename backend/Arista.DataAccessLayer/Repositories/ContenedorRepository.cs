
using Arista.DataAccessLayer.Data;
using Arista.DataAccessLayer.Filtros;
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

    public async Task<(List<Contenedor> Items, int Total)> ListarPublicosAsync(
        FiltroContenedores filtro,
        int page,
        int pageSize)
    {
        var query = _context.Contenedores
            .AsNoTracking()
            .Where(c => c.Activo
                     && c.Disponibilidad != Disponibilidad.Vendido
                     && c.Disponibilidad != Disponibilidad.Alquilado);

        query = AplicarFiltro(query, filtro);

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
public async Task<List<Contenedor>> ListarParaSitemapAsync()
{
    return await _context.Contenedores
        .AsNoTracking()
        .Where(c => c.Activo
            && c.Disponibilidad != Disponibilidad.Vendido
            && c.Disponibilidad != Disponibilidad.Alquilado)
        .OrderByDescending(c => c.FechaModificacion ?? c.FechaAlta)
        .ThenByDescending(c => c.Id)
        .ToListAsync();
}

private static IQueryable<Contenedor> AplicarFiltro(
    IQueryable<Contenedor> query,
    FiltroContenedores filtro)
{
    if (!string.IsNullOrWhiteSpace(filtro.Texto))
    {
        var texto = filtro.Texto.Trim();

        query = query.Where(c =>
            c.Titulo.Contains(texto) ||
            c.TipoContenedor.Nombre.Contains(texto) ||
            (c.Descripcion != null && c.Descripcion.Contains(texto)));
    }

    if (filtro.TipoContenedorId.HasValue)
        query = query.Where(c => c.TipoContenedorId == filtro.TipoContenedorId.Value);

    if (filtro.Medida.HasValue)
        query = query.Where(c => c.Medida == filtro.Medida.Value);

    if (filtro.Condicion.HasValue)
        query = query.Where(c => c.Condicion == filtro.Condicion.Value);

    if (filtro.Modalidad.HasValue)
        query = query.Where(c => c.Modalidad == filtro.Modalidad.Value);

    if (filtro.Disponibilidad.HasValue)
        query = query.Where(c => c.Disponibilidad == filtro.Disponibilidad.Value);

    if (filtro.Destacado.HasValue)
        query = query.Where(c => c.Destacado == filtro.Destacado.Value);

    if (filtro.PrecioVentaMinimo.HasValue)
        query = query.Where(c =>
            c.Precio.HasValue &&
            c.Precio.Value >= filtro.PrecioVentaMinimo.Value);

    if (filtro.PrecioVentaMaximo.HasValue)
        query = query.Where(c =>
            c.Precio.HasValue &&
            c.Precio.Value <= filtro.PrecioVentaMaximo.Value);

    if (filtro.PrecioAlquilerMinimo.HasValue)
        query = query.Where(c =>
            c.PrecioAlquilerMensual.HasValue &&
            c.PrecioAlquilerMensual.Value >= filtro.PrecioAlquilerMinimo.Value);

    if (filtro.PrecioAlquilerMaximo.HasValue)
        query = query.Where(c =>
            c.PrecioAlquilerMensual.HasValue &&
            c.PrecioAlquilerMensual.Value <= filtro.PrecioAlquilerMaximo.Value);

    return query;
}

    public async Task<(List<Contenedor> Items, int Total)> ListarAdminAsync(
        int page,
        int pageSize)
    {
        var query = _context.Contenedores
            .AsNoTracking()
            .Where(c => c.Activo);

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

    public async Task<int> ContarDestacadosAsync()
    {
        return await _context.Contenedores
            .CountAsync(c => c.Activo && c.Destacado);
    }

    // T1: consulta base para los contenedores p�blicos
    private IQueryable<Contenedor> Publicos()
    {
        return _context.Contenedores
            .AsNoTracking()
            .Include(c => c.TipoContenedor)
            .Include(c => c.Imagenes.Where(i => i.EsPrincipal))
            .Where(c => c.Activo
                && c.Disponibilidad != Disponibilidad.Vendido
                && c.Disponibilidad != Disponibilidad.Alquilado);
    }

    // T1: obtener contenedores destacados
    public async Task<List<Contenedor>> ListarDestacadosAsync(int cantidad)
    {
        return await Publicos()
            .Where(c => c.Destacado)
            .OrderByDescending(c => c.FechaModificacion ?? c.FechaAlta)
            .Take(cantidad)
            .ToListAsync();
    }

    // T1: obtener los �ltimos contenedores cargados
    public async Task<List<Contenedor>> ListarUltimosAsync(int cantidad)
    {
        return await Publicos()
            .OrderByDescending(c => c.FechaAlta)
            .ThenByDescending(c => c.Id)
            .Take(cantidad)
            .ToListAsync();
    }
}
