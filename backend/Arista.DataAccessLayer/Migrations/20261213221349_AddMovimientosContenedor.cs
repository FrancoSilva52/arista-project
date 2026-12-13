using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Arista.DataAccessLayer.Migrations
{
    /// <inheritdoc />
    public partial class AddMovimientosContenedor : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "MovimientosContenedor",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    ContenedorId = table.Column<int>(type: "int", nullable: false),
                    DisponibilidadAnterior = table.Column<string>(type: "nvarchar(20)", maxLength: 20, nullable: true),
                    DisponibilidadNueva = table.Column<string>(type: "nvarchar(20)", maxLength: 20, nullable: false),
                    Comentario = table.Column<string>(type: "nvarchar(300)", maxLength: 300, nullable: true),
                    Usuario = table.Column<string>(type: "nvarchar(120)", maxLength: 120, nullable: false),
                    Fecha = table.Column<DateTime>(type: "datetime2", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_MovimientosContenedor", x => x.Id);
                    table.ForeignKey(
                        name: "FK_MovimientosContenedor_Contenedores_ContenedorId",
                        column: x => x.ContenedorId,
                        principalTable: "Contenedores",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateIndex(
                name: "IX_MovimientosContenedor_ContenedorId_Fecha",
                table: "MovimientosContenedor",
                columns: new[] { "ContenedorId", "Fecha" });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "MovimientosContenedor");
        }
    }
}
