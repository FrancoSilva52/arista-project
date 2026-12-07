namespace ProyectoFinal.PresentationLayer.Middlewares;

/// <summary>
/// Atrapa en un solo lugar cualquier excepción que suba desde controladores,
/// servicios o repositorios, y la traduce al código HTTP que corresponde.
/// Así no hace falta un try/catch en cada controlador.
/// </summary>
public class ExceptionHandlingMiddleware
{
    private readonly RequestDelegate _next;
    private readonly ILogger<ExceptionHandlingMiddleware> _logger;

    public ExceptionHandlingMiddleware(RequestDelegate next, ILogger<ExceptionHandlingMiddleware> logger)
    {
        _next = next;
        _logger = logger;
    }

    public async Task InvokeAsync(HttpContext context)
    {
        try
        {
            await _next(context);   // pasa el pedido al siguiente middleware
        }
        catch (Exception ex)
        {
            await HandleExceptionAsync(context, ex);
        }
    }

    private Task HandleExceptionAsync(HttpContext context, Exception ex)
    {
        int status = StatusCodes.Status500InternalServerError;
        string message = "Ocurrió un error inesperado";   // genérico: el detalle va al log

        if (ex is KeyNotFoundException)
        {
            status = StatusCodes.Status404NotFound;
            message = ex.Message;
        }
        else if (ex is ArgumentException)   // incluye ArgumentNullException
        {
            status = StatusCodes.Status400BadRequest;
            message = ex.Message;
        }
        else if (ex is UnauthorizedAccessException)
        {
            status = StatusCodes.Status403Forbidden;
            message = ex.Message;
        }
        else
        {
            _logger.LogError(ex, "Error no controlado en {Method} {Path}", context.Request.Method, context.Request.Path);
        }

        context.Response.StatusCode = status;
        return context.Response.WriteAsJsonAsync(new { error = message });
    }
}
