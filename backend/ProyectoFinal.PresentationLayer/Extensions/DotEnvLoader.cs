namespace ProyectoFinal.PresentationLayer.Extensions;

/// <summary>
/// Lee el archivo .env.dev de la raíz del repo y carga cada línea CLAVE=valor como variable de entorno.
/// .NET lee las variables de entorno y pisan lo que diga appsettings (el __ equivale a los dos puntos:
/// ConnectionStrings__DefaultConnection = ConnectionStrings:DefaultConnection).
/// Si el archivo no existe (por ejemplo, en la app publicada), no hace nada: ahí las variables las da la plataforma.
/// </summary>
public static class DotEnvLoader
{
    public static string? Load(string fileName = ".env.dev")
    {
        // Busca el archivo subiendo desde la carpeta actual (sirve igual con dotnet run, dotnet ef o Visual Studio).
        var dir = new DirectoryInfo(Directory.GetCurrentDirectory());
        while (dir != null && !File.Exists(Path.Combine(dir.FullName, fileName)))
        {
            dir = dir.Parent;
        }
        if (dir == null) return null;

        var path = Path.Combine(dir.FullName, fileName);
        foreach (var rawLine in File.ReadAllLines(path))
        {
            var line = rawLine.Trim();
            if (line.Length == 0 || line.StartsWith('#')) continue;   // vacías y comentarios

            var separator = line.IndexOf('=');
            if (separator <= 0) continue;

            var key = line[..separator].Trim();
            var value = line[(separator + 1)..].Trim().Trim('"');

            // Una variable que ya existe (por ejemplo, de launchSettings o de la plataforma) no se pisa.
            if (Environment.GetEnvironmentVariable(key) is null)
            {
                Environment.SetEnvironmentVariable(key, value);
            }
        }
        return path;
    }
}
