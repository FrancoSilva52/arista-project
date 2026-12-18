using Arista.BusinessLayer.DTOs.Contenedores;
using Arista.BusinessLayer.Mappers;
using Arista.Common.DTOs;
using Arista.BusinessLayer.Helpers;
using Arista.DataAccessLayer.Models;
using Arista.DataAccessLayer.Models.Enums;
using Arista.DataAccessLayer.Repositories;
using Arista.DataAccessLayer.Filtros;

namespace Arista.BusinessLayer.Services;

public class ContenedorService : IContenedorService
{
    private readonly IContenedorRepository _repository;
    private readonly ITipoContenedorRepository _tipoRepository;
    private readonly IMovimientoRepository _movimientoRepository;

    public const int MaxDestacados = 6;

    public ContenedorService(
        IContenedorRepository repository,
        ITipoContenedorRepository tipoRepository,
        IMovimientoRepository movimientoRepository)
    {
        _repository = repository;
        _tipoRepository = tipoRepository;
        _movimientoRepository = movimientoRepository;
    }

    public async Task<ContenedorDetalleDto> ObtenerAsync(int id)
    {
        var contenedor = await _repository.ObtenerPorIdAsync(id)
            ?? throw new KeyNotFoundException($"No existe el contenedor {id}");

        return ContenedorMapper.ToDetalleDto(contenedor);
    }

    public async Task<PagedResult<ContenedorListadoDto>> ListarPublicosAsync(ContenedorFiltroDto dto)
    {
        var page = dto.Page < 1 ? 1 : dto.Page;
        var pageSize = dto.PageSize is < 1 or > 48 ? 12 : dto.PageSize;

var filtro = new FiltroContenedores
{
    Texto = dto.Q,
    TipoContenedorId = dto.TipoContenedorId,
    Medida = dto.Medida,
    Condicion = dto.Condicion,
    Modalidad = dto.Modalidad,
    Disponibilidad = dto.Disponibilidad,
    Destacado = dto.Destacado,
    PrecioVentaMinimo = dto.PrecioVentaMinimo,
    PrecioVentaMaximo = dto.PrecioVentaMaximo,
    PrecioAlquilerMinimo = dto.PrecioAlquilerMinimo,
    PrecioAlquilerMaximo = dto.PrecioAlquilerMaximo
};
        var (items, total) = await _repository.ListarPublicosAsync(filtro, page, pageSize);

        return new PagedResult<ContenedorListadoDto>
        {
            Items = items.Select(ContenedorMapper.ToListadoDto).ToList(),
            TotalCount = total,
            PageIndex = page,
            PageSize = pageSize
        };
    }

    public async Task<PagedResult<ContenedorListadoDto>> ListarAdminAsync(int page, int pageSize)
    {
        if (page < 1) page = 1;
        if (pageSize < 1 || pageSize > 100) pageSize = 20;

        var (items, total) = await _repository.ListarAdminAsync(page, pageSize);

        return new PagedResult<ContenedorListadoDto>
        {
            Items = items.Select(ContenedorMapper.ToListadoDto).ToList(),
            TotalCount = total,
            PageIndex = page,
            PageSize = pageSize
        };
    }

    // T2: obtener destacados o, si no hay, los últimos 6 cargados.
    public async Task<List<ContenedorListadoDto>> ListarDestacadosAsync()
    {
        var items = await _repository.ListarDestacadosAsync(MaxDestacados);

        if (items.Count == 0)
            items = await _repository.ListarUltimosAsync(MaxDestacados);

        return items.Select(ContenedorMapper.ToListadoDto).ToList();
    }

    public async Task<ContenedorDetalleDto> CrearAsync(CreateContenedorDto dto)
    {
        if (!await _tipoRepository.ExisteAsync(dto.TipoContenedorId))
            throw new ArgumentException("El tipo de contenedor no existe");

        ValidarModalidad(dto.Modalidad, dto.Disponibilidad);

        var contenedor = new Contenedor
        {
            Titulo = dto.Titulo.Trim(),
            Slug = SlugHelper.Generar(dto.Titulo),
            Descripcion = dto.Descripcion?.Trim(),
            TipoContenedorId = dto.TipoContenedorId,
            Medida = dto.Medida,
            MedidaDetalle = dto.MedidaDetalle?.Trim(),
            Capacidad = dto.Capacidad?.Trim(),
            Condicion = dto.Condicion,
            Modalidad = dto.Modalidad,
            Precio = dto.Modalidad == Modalidad.Alquiler ? null : dto.Precio,
            PrecioAlquilerMensual = dto.Modalidad == Modalidad.Venta ? null : dto.PrecioAlquilerMensual,
            Moneda = dto.Moneda,
            Ubicacion = dto.Ubicacion?.Trim(),
            Disponibilidad = dto.Disponibilidad,
            FechaAlta = DateTime.UtcNow
        };

        await _repository.AgregarAsync(contenedor);

        return await ObtenerAsync(contenedor.Id);
    }
        public async Task<List<ContenedorSitemapDto>> ListarParaSitemapAsync()
{
    var items = await _repository.ListarParaSitemapAsync();

    return items.Select(c => new ContenedorSitemapDto
    {
        Id = c.Id,
        Slug = c.Slug,
        LastModified = c.FechaModificacion ?? c.FechaAlta
    }).ToList();
}
    public async Task ActualizarAsync(int id, UpdateContenedorDto dto, string usuario)
    {
        var contenedor = await _repository.ObtenerPorIdAsync(id)
            ?? throw new KeyNotFoundException($"No existe el contenedor {id}");

        if (!await _tipoRepository.ExisteAsync(dto.TipoContenedorId))
            throw new ArgumentException("El tipo de contenedor no existe");

        ValidarModalidad(dto.Modalidad, dto.Disponibilidad);

        contenedor.Titulo = dto.Titulo.Trim();
        contenedor.Slug = SlugHelper.Generar(dto.Titulo);
        contenedor.Descripcion = dto.Descripcion?.Trim();
        contenedor.TipoContenedorId = dto.TipoContenedorId;
        contenedor.Medida = dto.Medida;
        contenedor.MedidaDetalle = dto.MedidaDetalle?.Trim();
        contenedor.Capacidad = dto.Capacidad?.Trim();
        contenedor.Condicion = dto.Condicion;
        contenedor.Modalidad = dto.Modalidad;
        contenedor.Precio = dto.Modalidad == Modalidad.Alquiler ? null : dto.Precio;
        contenedor.PrecioAlquilerMensual = dto.Modalidad == Modalidad.Venta ? null : dto.PrecioAlquilerMensual;
        contenedor.Moneda = dto.Moneda;
        contenedor.Ubicacion = dto.Ubicacion?.Trim();

        if (contenedor.Disponibilidad != dto.Disponibilidad)
            RegistrarMovimiento(contenedor, dto.Disponibilidad, "Cambio desde la edición", usuario);

        contenedor.Disponibilidad = dto.Disponibilidad;

        if (dto.Disponibilidad is Disponibilidad.Vendido or Disponibilidad.Alquilado)
            contenedor.Destacado = false;

        contenedor.FechaModificacion = DateTime.UtcNow;

        await _repository.GuardarCambiosAsync();
    }

    public async Task EliminarAsync(int id)
    {
        var contenedor = await _repository.ObtenerPorIdAsync(id)
            ?? throw new KeyNotFoundException($"No existe el contenedor {id}");

        contenedor.Activo = false;
        contenedor.FechaModificacion = DateTime.UtcNow;

        await _repository.GuardarCambiosAsync();
    }

    public async Task CambiarDisponibilidadAsync(
        int id,
        Disponibilidad disponibilidad,
        string? comentario,
        string usuario)
    {
        var contenedor = await _repository.ObtenerPorIdAsync(id)
            ?? throw new KeyNotFoundException($"No existe el contenedor {id}");

        if (contenedor.Disponibilidad == disponibilidad) return;

        ValidarModalidad(contenedor.Modalidad, disponibilidad);

        RegistrarMovimiento(contenedor, disponibilidad, comentario, usuario);
        contenedor.Disponibilidad = disponibilidad;

        if (disponibilidad is Disponibilidad.Vendido or Disponibilidad.Alquilado)
            contenedor.Destacado = false;

        contenedor.FechaModificacion = DateTime.UtcNow;

        await _repository.GuardarCambiosAsync();
    }

    public async Task CambiarDestacadoAsync(int id, bool destacado)
    {
        var contenedor = await _repository.ObtenerPorIdAsync(id)
            ?? throw new KeyNotFoundException($"No existe el contenedor {id}");

        if (contenedor.Destacado == destacado) return;

        if (destacado)
        {
            if (contenedor.Disponibilidad is Disponibilidad.Vendido or Disponibilidad.Alquilado)
                throw new ArgumentException("No se puede destacar un contenedor vendido o alquilado");

            if (await _repository.ContarDestacadosAsync() >= MaxDestacados)
                throw new ArgumentException($"Ya hay {MaxDestacados} destacados. Desmarcá uno primero.");
        }

        contenedor.Destacado = destacado;
        contenedor.FechaModificacion = DateTime.UtcNow;

        await _repository.GuardarCambiosAsync();
    }

    private static void ValidarModalidad(Modalidad modalidad, Disponibilidad disponibilidad)
    {
        if (disponibilidad == Disponibilidad.Alquilado && modalidad == Modalidad.Venta)
            throw new ArgumentException("Un contenedor que solo se vende no puede estar Alquilado");

        if (disponibilidad == Disponibilidad.Vendido && modalidad == Modalidad.Alquiler)
            throw new ArgumentException("Un contenedor que solo se alquila no puede estar Vendido");
    }

    private void RegistrarMovimiento(
        Contenedor contenedor,
        Disponibilidad nueva,
        string? comentario,
        string usuario)
    {
        _movimientoRepository.Agregar(new MovimientoContenedor
        {
            ContenedorId = contenedor.Id,
            DisponibilidadAnterior = contenedor.Disponibilidad,
            DisponibilidadNueva = nueva,
            Comentario = string.IsNullOrWhiteSpace(comentario) ? null : comentario.Trim(),
            Usuario = usuario,
            Fecha = DateTime.UtcNow
        });
    }
}

