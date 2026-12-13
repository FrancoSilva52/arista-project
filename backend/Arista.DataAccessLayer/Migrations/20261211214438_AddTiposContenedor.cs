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
            migrationBuilder.DropForeignKey(
                name: "FK_Contenedores_TipoContenedor_TipoContenedorId",
                table: "Contenedores");

            migrationBuilder.DropPrimaryKey(
                name: "PK_TipoContenedor",
                table: "TipoContenedor");

            migrationBuilder.RenameTable(
                name: "TipoContenedor",
                newName: "TiposContenedor");

            migrationBuilder.AlterColumn<string>(
                name: "Nombre",
                table: "TiposContenedor",
                type: "nvarchar(60)",
                maxLength: 60,
                nullable: false,
                oldClrType: typeof(string),
                oldType: "nvarchar(max)");

            migrationBuilder.AddPrimaryKey(
                name: "PK_TiposContenedor",
                table: "TiposContenedor",
                column: "Id");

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

            migrationBuilder.AddForeignKey(
                name: "FK_Contenedores_TiposContenedor_TipoContenedorId",
                table: "Contenedores",
                column: "TipoContenedorId",
                principalTable: "TiposContenedor",
                principalColumn: "Id",
                onDelete: ReferentialAction.Restrict);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_Contenedores_TiposContenedor_TipoContenedorId",
                table: "Contenedores");

            migrationBuilder.DropPrimaryKey(
                name: "PK_TiposContenedor",
                table: "TiposContenedor");

            migrationBuilder.DropIndex(
                name: "IX_TiposContenedor_Nombre",
                table: "TiposContenedor");

            migrationBuilder.DeleteData(
                table: "TiposContenedor",
                keyColumn: "Id",
                keyValue: 1);

            migrationBuilder.DeleteData(
                table: "TiposContenedor",
                keyColumn: "Id",
                keyValue: 2);

            migrationBuilder.DeleteData(
                table: "TiposContenedor",
                keyColumn: "Id",
                keyValue: 3);

            migrationBuilder.DeleteData(
                table: "TiposContenedor",
                keyColumn: "Id",
                keyValue: 4);

            migrationBuilder.DeleteData(
                table: "TiposContenedor",
                keyColumn: "Id",
                keyValue: 5);

            migrationBuilder.RenameTable(
                name: "TiposContenedor",
                newName: "TipoContenedor");

            migrationBuilder.AlterColumn<string>(
                name: "Nombre",
                table: "TipoContenedor",
                type: "nvarchar(max)",
                nullable: false,
                oldClrType: typeof(string),
                oldType: "nvarchar(60)",
                oldMaxLength: 60);

            migrationBuilder.AddPrimaryKey(
                name: "PK_TipoContenedor",
                table: "TipoContenedor",
                column: "Id");

            migrationBuilder.AddForeignKey(
                name: "FK_Contenedores_TipoContenedor_TipoContenedorId",
                table: "Contenedores",
                column: "TipoContenedorId",
                principalTable: "TipoContenedor",
                principalColumn: "Id",
                onDelete: ReferentialAction.Restrict);
        }
    }
}
