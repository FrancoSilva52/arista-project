using System.ComponentModel.DataAnnotations;

namespace Arista.BusinessLayer.DTOs.Configuracion;

public class UpdateConfiguracionDto
{
    [Required(ErrorMessage = "El número es obligatorio")]
    [RegularExpression(@"^\d{10,15}$", ErrorMessage = "Solo números, con código de país. Ej.: 5491122334455")]
    public string WhatsAppNumero { get; set; } = string.Empty;

    [Required(ErrorMessage = "El mensaje es obligatorio")]
    [StringLength(300, MinimumLength = 5, ErrorMessage = "El mensaje tiene que tener entre 5 y 300 caracteres")]
    public string WhatsAppMensaje { get; set; } = string.Empty;

    [EmailAddress(ErrorMessage = "El email no es válido")]
    [StringLength(120)]
    public string? EmailContacto { get; set; }

    [StringLength(120)]
    public string? HorarioAtencion { get; set; }

    [StringLength(120)]
    public string? TiempoRespuesta { get; set; }
}
