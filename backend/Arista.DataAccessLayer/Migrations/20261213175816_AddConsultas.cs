using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Arista.DataAccessLayer.Migrations
{
    /// <inheritdoc />
    public partial class AddConsultas : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "Consultas",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    Tipo = table.Column<string>(type: "nvarchar(20)", maxLength: 20, nullable: false),
                    ContenedorId = table.Column<int>(type: "int", nullable: true),
                    TipoContenedorId = table.Column<int>(type: "int", nullable: true),
                    Medida = table.Column<string>(type: "nvarchar(20)", maxLength: 20, nullable: true),
                    Modalidad = table.Column<string>(type: "nvarchar(20)", maxLength: 20, nullable: true),
                    Cantidad = table.Column<int>(type: "int", nullable: false),
                    LocalidadEntrega = table.Column<string>(type: "nvarchar(120)", maxLength: 120, nullable: true),
                    PlazoAlquilerMeses = table.Column<int>(type: "int", nullable: true),
                    FechaEstimada = table.Column<DateTime>(type: "datetime2", nullable: true),
                    Nombre = table.Column<string>(type: "nvarchar(80)", maxLength: 80, nullable: false),
                    Email = table.Column<string>(type: "nvarchar(120)", maxLength: 120, nullable: true),
                    Telefono = table.Column<string>(type: "nvarchar(30)", maxLength: 30, nullable: true),
                    Mensaje = table.Column<string>(type: "nvarchar(1000)", maxLength: 1000, nullable: true),
                    Estado = table.Column<string>(type: "nvarchar(20)", maxLength: 20, nullable: false),
                    Responsable = table.Column<string>(type: "nvarchar(80)", maxLength: 80, nullable: true),
                    NotaInterna = table.Column<string>(type: "nvarchar(1000)", maxLength: 1000, nullable: true),
                    Fecha = table.Column<DateTime>(type: "datetime2", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Consultas", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Consultas_Contenedores_ContenedorId",
                        column: x => x.ContenedorId,
                        principalTable: "Contenedores",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.SetNull);
                    table.ForeignKey(
                        name: "FK_Consultas_TiposContenedor_TipoContenedorId",
                        column: x => x.TipoContenedorId,
                        principalTable: "TiposContenedor",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.SetNull);
                });

            migrationBuilder.CreateIndex(
                name: "IX_Consultas_ContenedorId",
                table: "Consultas",
                column: "ContenedorId");

            migrationBuilder.CreateIndex(
                name: "IX_Consultas_Estado_Fecha",
                table: "Consultas",
                columns: new[] { "Estado", "Fecha" });

            migrationBuilder.CreateIndex(
                name: "IX_Consultas_TipoContenedorId",
                table: "Consultas",
                column: "TipoContenedorId");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "Consultas");
        }
    }
}
