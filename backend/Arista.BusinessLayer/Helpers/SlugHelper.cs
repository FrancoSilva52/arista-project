using System.Globalization;
using System.Text;
using System.Text.RegularExpressions;

namespace Arista.BusinessLayer.Helpers;

public static class SlugHelper
{
    public static string Generar(string texto)
    {
        var normalizado = texto.Normalize(NormalizationForm.FormD);
        var sb = new StringBuilder();
        foreach (var ch in normalizado)
        {
            if (CharUnicodeInfo.GetUnicodeCategory(ch) != UnicodeCategory.NonSpacingMark) sb.Append(ch);
        }

        var slug = Regex.Replace(sb.ToString().ToLowerInvariant(), @"[^a-z0-9]+", "-").Trim('-');

        return slug.Length > 150 ? slug[..150].Trim('-') : slug;
    }
}
