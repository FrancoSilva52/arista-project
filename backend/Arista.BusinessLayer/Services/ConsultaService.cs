using Arista.BusinessLayer.DTOs.Consultas;
using Arista.BusinessLayer.Mappers;
using Arista.Common.DTOs;
using Arista.DataAccessLayer.Models;
using Arista.DataAccessLayer.Models.Enums;
using Arista.DataAccessLayer.Repositories;

namespace Arista.BusinessLayer.Services;

public class ConsultaService : IConsultaService
{
    private readonly IConsultaRepository _repository;
    private readonly IContenedorRepository _contenedorRepository;
    private readonly ITipoContenedorRepository _tipoRepository;

    public ConsultaService(
        IConsultaRepository repository,
        IContenedorRepository contenedorRepository,
        ITipoContenedorRepository tipoRepository)
    {
        _repository = repository;
        _contenedorRepository = contenedorRepository;
        _tipoRepository = tipoRepository;
    }

    public static string Numero(TipoConsulta tipo, int id) =>
        $"{(tipo == TipoConsulta.Cotizacion ? "COT" : "CON")}-{id:D6}";

    public async Task<ConsultaCreadaDto> CrearAsync(CreateConsultaDto dto)
    {
        var tipo = dto.Tipo!.Value;

        // Si el campo trampa está lleno, no guardamos la solicitud.
        if (!string.IsNullOrWhiteSpace(dto.Sitio))
            return new ConsultaCreadaDto { Id = 0, Numero = Numero(tipo, 0) };

        // 1. Reglas de negocio
        var email = Limpiar(dto.Email);
        var telefono = Limpiar(dto.Telefono);

        if (email is null && telefono is null)
            throw new ArgumentException("Dejanos un email o un teléfono para responderte");

        if (dto.ContenedorId is int contenedorId &&
            !await _contenedorRepository.ExisteAsync(contenedorId))
            throw new ArgumentException("El contenedor elegido ya no está publicado");

        if (dto.TipoContenedorId is int tipoId &&
            !await _tipoRepository.ExisteAsync(tipoId))
            throw new ArgumentException("El tipo de contenedor no existe");

        if (tipo == TipoConsulta.Consulta && Limpiar(dto.Mensaje) is null)
            throw new ArgumentException("Escribí tu consulta");

        if (tipo == TipoConsulta.Cotizacion)
        {
            if (dto.Modalidad is null)
                throw new ArgumentException("Indicá si querés comprar o alquilar");

            if (Limpiar(dto.LocalidadEntrega) is null)
                throw new ArgumentException("Indicá la localidad de entrega");

            if (dto.Modalidad == Modalidad.Alquiler &&
                dto.PlazoAlquilerMeses is null)
                throw new ArgumentException("Si es alquiler, indicá por cuántos meses");

            if (dto.ContenedorId is null && dto.TipoContenedorId is null)
                throw new ArgumentException("Elegí qué tipo de contenedor necesitás");
        }

        if (dto.FechaEstimada is DateTime fecha &&
            fecha.Date < DateTime.UtcNow.Date)
            throw new ArgumentException("La fecha estimada no puede ser anterior a hoy");

        // 2. Convertir DTO a modelo
        var consulta = new Consulta
        {
            Tipo = tipo,
            ContenedorId = dto.ContenedorId,
            TipoContenedorId = dto.TipoContenedorId,
            Medida = dto.Medida,
            Modalidad = dto.Modalidad,
            Cantidad = dto.Cantidad,
            LocalidadEntrega = Limpiar(dto.LocalidadEntrega),
            PlazoAlquilerMeses = dto.Modalidad == Modalidad.Alquiler
                ? dto.PlazoAlquilerMeses
                : null,
            FechaEstimada = dto.FechaEstimada,
            Nombre = dto.Nombre.Trim(),
            Email = email,
            Telefono = telefono,
            Mensaje = Limpiar(dto.Mensaje),
            Estado = EstadoConsulta.Nueva,
            Fecha = DateTime.UtcNow
        };

        // 3. Guardar y generar número
        await _repository.AgregarAsync(consulta);

        return new ConsultaCreadaDto
        {
            Id = consulta.Id,
            Numero = Numero(consulta.Tipo, consulta.Id)
        };
    }

    public async Task<PagedResult<ConsultaListadoDto>> ListarAsync(
        EstadoConsulta? estado, TipoConsulta? tipo, int page, int pageSize)
    {
        if (page < 1) page = 1;
        if (pageSize < 1 || pageSize > 100) pageSize = 20;

        var (items, total) = await _repository.ListarAsync(estado, tipo, page, pageSize);

        return new PagedResult<ConsultaListadoDto>
        {
            Items = items.Select(ConsultaMapper.ToListadoDto).ToList(),
            TotalCount = total,
            PageIndex = page,
            PageSize = pageSize
        };
    }

    public async Task<ConsultaDetalleDto> ObtenerAsync(int id)
    {
        var consulta = await _repository.ObtenerPorIdAsync(id)
            ?? throw new KeyNotFoundException($"No existe la solicitud {id}");
        return ConsultaMapper.ToDetalleDto(consulta);
    }

    public async Task ActualizarAsync(int id, ActualizarConsultaDto dto)
    {
        var consulta = await _repository.ObtenerPorIdAsync(id)
            ?? throw new KeyNotFoundException($"No existe la solicitud {id}");

        consulta.Estado = dto.Estado!.Value;
        consulta.NotaInterna = Limpiar(dto.NotaInterna);
        consulta.Responsable = Limpiar(dto.Responsable);

        await _repository.GuardarCambiosAsync();
    }

    public Task<int> ContarNuevasAsync() => _repository.ContarNuevasAsync();

    private static string? Limpiar(string? texto) =>
        string.IsNullOrWhiteSpace(texto) ? null : texto.Trim();
}
