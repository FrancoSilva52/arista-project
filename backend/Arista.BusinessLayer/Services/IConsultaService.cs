using Arista.BusinessLayer.DTOs.Consultas;
using Arista.Common.DTOs;
using Arista.DataAccessLayer.Models.Enums;

namespace Arista.BusinessLayer.Services;

public interface IConsultaService
{
    Task<ConsultaCreadaDto> CrearAsync(CreateConsultaDto dto);

    Task<PagedResult<ConsultaListadoDto>> ListarAsync(EstadoConsulta? estado, TipoConsulta? tipo, int page, int pageSize);

    Task<ConsultaDetalleDto> ObtenerAsync(int id);

    Task ActualizarAsync(int id, ActualizarConsultaDto dto);

    Task<int> ContarNuevasAsync();
}
