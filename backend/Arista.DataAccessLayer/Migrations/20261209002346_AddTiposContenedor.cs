using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

#pragma warning disable CA1814 // Prefer jagged arrays over multidimensional

namespace Arista.DataAccessLayer.Migrations
{
    /// <inheritdoc />
    public partial class AddTiposContenedor : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "TiposContenedor",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    Nombre = table.Column<string>(type: "nvarchar(60)", maxLength: 60, nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_TiposContenedor", x => x.Id);
                });

            migrationBuilder.InsertData(
                table: "TiposContenedor",
                columns: new[] { "Id", "Nombre" },
                values: new object[,]
                {
                    { 1, "Dry" },
                    { 2, "High Cube" },
                    { 3, "Reefer" },
                    { 4, "Open Top" },
                    { 5, "Oficina / Habitable" }
                });

            migrationBuilder.CreateIndex(
                name: "IX_TiposContenedor_Nombre",
                table: "TiposContenedor",
                column: "Nombre",
                unique: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "TiposContenedor");
        }
    }
}
