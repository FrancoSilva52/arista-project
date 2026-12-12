BEGIN TRANSACTION;
CREATE TABLE [TipoContenedor] (
    [Id] int NOT NULL IDENTITY,
    [Nombre] nvarchar(max) NOT NULL,
    CONSTRAINT [PK_TipoContenedor] PRIMARY KEY ([Id])
);

CREATE TABLE [Contenedores] (
    [Id] int NOT NULL IDENTITY,
    [Titulo] nvarchar(120) NOT NULL,
    [Slug] nvarchar(160) NOT NULL,
    [Descripcion] nvarchar(4000) NULL,
    [TipoContenedorId] int NOT NULL,
    [Medida] nvarchar(20) NOT NULL,
    [MedidaDetalle] nvarchar(100) NULL,
    [Capacidad] nvarchar(60) NULL,
    [Condicion] nvarchar(20) NOT NULL,
    [Modalidad] nvarchar(20) NOT NULL,
    [Precio] decimal(18,2) NULL,
    [PrecioAlquilerMensual] decimal(18,2) NULL,
    [Moneda] nvarchar(3) NOT NULL,
    [Ubicacion] nvarchar(120) NULL,
    [Disponibilidad] nvarchar(20) NOT NULL,
    [Destacado] bit NOT NULL,
    [Activo] bit NOT NULL,
    [FechaAlta] datetime2 NOT NULL,
    [FechaModificacion] datetime2 NULL,
    CONSTRAINT [PK_Contenedores] PRIMARY KEY ([Id]),
    CONSTRAINT [FK_Contenedores_TipoContenedor_TipoContenedorId] FOREIGN KEY ([TipoContenedorId]) REFERENCES [TipoContenedor] ([Id]) ON DELETE NO ACTION
);

CREATE TABLE [ImagenesContenedor] (
    [Id] int NOT NULL IDENTITY,
    [ContenedorId] int NOT NULL,
    [Url] nvarchar(500) NOT NULL,
    [PublicId] nvarchar(200) NOT NULL,
    [Orden] int NOT NULL,
    [EsPrincipal] bit NOT NULL,
    CONSTRAINT [PK_ImagenesContenedor] PRIMARY KEY ([Id]),
    CONSTRAINT [FK_ImagenesContenedor_Contenedores_ContenedorId] FOREIGN KEY ([ContenedorId]) REFERENCES [Contenedores] ([Id]) ON DELETE CASCADE
);

CREATE INDEX [IX_Contenedores_TipoContenedorId] ON [Contenedores] ([TipoContenedorId]);

CREATE INDEX [IX_ImagenesContenedor_ContenedorId] ON [ImagenesContenedor] ([ContenedorId]);

INSERT INTO [__EFMigrationsHistory] ([MigrationId], [ProductVersion])
VALUES (N'20261209191343_AddContenedores', N'10.0.15');

COMMIT;


