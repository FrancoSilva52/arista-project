using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Arista.DataAccessLayer.Migrations
{
    /// <inheritdoc />
    public partial class AddWhatsAppMensajeYTiempoRespuesta : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "TiempoRespuesta",
                table: "ConfiguracionSitio",
                type: "nvarchar(250)",
                maxLength: 250,
                nullable: true);

            migrationBuilder.AddColumn<string>(
                name: "WhatsAppMensaje",
                table: "ConfiguracionSitio",
                type: "nvarchar(500)",
                maxLength: 500,
                nullable: true);

            migrationBuilder.UpdateData(
                table: "ConfiguracionSitio",
                keyColumn: "Id",
                keyValue: 1,
                columns: new[] { "TiempoRespuesta", "WhatsAppMensaje" },
                values: new object[] { null, null });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "TiempoRespuesta",
                table: "ConfiguracionSitio");

            migrationBuilder.DropColumn(
                name: "WhatsAppMensaje",
                table: "ConfiguracionSitio");
        }
    }
}
