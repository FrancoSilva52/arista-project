using Arista.BusinessLayer.DTOs.Consultas;

namespace Arista.BusinessLayer.Services;

public interface IConsultaService
{
    Task<ConsultaCreadaDto> CrearAsync(CreateConsultaDto dto);
}
