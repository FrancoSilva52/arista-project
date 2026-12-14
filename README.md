# Arista

Catálogo web para vender y alquilar contenedores marítimos. Los visitantes ven los contenedores disponibles con sus fotos, piden una cotización o consultan por WhatsApp. El dueño administra todo desde un panel privado: publicaciones, fotos, disponibilidad y las solicitudes que llegan.

**Problema que resuelve:** hoy la venta de contenedores se maneja por mensajes sueltos y fotos reenviadas. Arista junta el catálogo, el contacto y el seguimiento de cada cliente en un solo lugar.

## Links

- **App publicada:** <https://arista-project-tau.vercel.app>
- **Repositorio:** <https://github.com/FrancoSilva52/arista-project>
- **API:** publicada en MonsterASP (la usa la app; la URL está en las variables de Vercel)

## Integrantes

| Nombre | GitHub | Qué hizo |
|---|---|---|
| Franco Silva (líder) | [@FrancoSilva52](https://github.com/FrancoSilva52) | Diseño y colores, header y footer, pantalla de login, publicación del front en Vercel |
| Gabriel Nicolás Silva | [@XNico41](https://github.com/XNico41) | Publicación de la API y la base en MonsterASP, modelos de contenedores e imágenes, pedido de cotización y consulta |
| Agustín Escobar | [@coopbota](https://github.com/coopbota) | Configuración del sitio, integración con Cloudinary y subida de fotos |
| Victor Bernal | [@victorumble](https://github.com/victorumble) | Tipos de contenedor, detalle del contenedor, botones de WhatsApp |
| Joselin Soria | [@joselinsoria2-cmyk](https://github.com/joselinsoria2-cmyk) | Catálogo, autenticación de la API, panel de administración (contenedores, historial, solicitudes, datos de contacto), gestión de fotos y galería |

## Qué se puede hacer

**Visitantes**
- Ver el catálogo con foto, tipo, medida, condición y precio (venta, alquiler o “Consultar”).
- Abrir cada contenedor y pasar sus fotos en una galería (con flechas, miniaturas o deslizando en el celular).
- Consultar por WhatsApp con el mensaje ya escrito, desde el detalle o desde el botón flotante.
- Pedir una cotización (tipo, medida, compra o alquiler, cantidad, lugar y fecha de entrega) o dejar una consulta.

**Administrador** (`/login` → `/admin`)
- Cargar, editar y dar de baja contenedores.
- Cambiar la disponibilidad (disponible, reservado, alquilado, vendido) y ver el historial de cambios de cada uno.
- Subir fotos, ordenarlas, elegir la principal y borrarlas.
- Ver la bandeja de solicitudes, filtrarlas por estado y tipo, anotar qué se hizo y marcarlas como respondidas.
- Cambiar el número de WhatsApp, el mensaje, el email, el horario y el tiempo de respuesta, sin tocar código.

**Próximos pasos (Etapa 2):** búsqueda y filtros del catálogo, destacados en el inicio, SEO, tipos de contenedor desde el panel y métricas de visitas.

## Tecnologías

| Parte | Tecnología |
|---|---|
| Frontend | Next.js 16 (App Router, Server Actions), React 19, TypeScript, Tailwind CSS 4, React Hook Form + Zod |
| Backend | .NET 10, ASP.NET Core Web API con controladores, arquitectura en tres capas |
| Base de datos | SQL Server con Entity Framework Core 10 (migraciones) |
| Autenticación | ASP.NET Core Identity + JWT (el token viaja en una cookie `httpOnly`) |
| Imágenes | Cloudinary |
| Documentación de la API | Swagger en `/swagger` |
| Deploy | Front en Vercel (se publica solo con cada push a `main`). API y base en MonsterASP, publicada con GitHub Actions |

## Arquitectura

```
Navegador ──► Next.js (Vercel) ──► API .NET (MonsterASP) ──► SQL Server (MonsterASP)
                                          │
                                          └──► Cloudinary (fotos)
```

El navegador nunca llama a la API directo: las páginas y las Server Actions de Next lo hacen desde el servidor y le agregan el token del admin.

## Estructura del repositorio (monorepo)

```
arista-project/
├── backend/
│   ├── Arista.PresentationLayer/     ← API: controladores (públicos y /api/admin), middlewares, Program.cs
│   ├── Arista.BusinessLayer/         ← servicios, DTOs, mappers y reglas de negocio
│   ├── Arista.DataAccessLayer/       ← EF Core: modelos, configuraciones, repositorios, migraciones, seed
│   └── Arista.Common/                ← lo que comparten las capas (PagedResult<T>)
├── frontend/
│   ├── app/(sitio)/                  ← páginas del sitio y del panel (/contenedores, /cotizar, /admin…)
│   ├── app/login/                    ← pantalla de login
│   ├── components/                   ← componentes (tarjetas, galería, formularios, tablas del panel)
│   ├── actions/                      ← Server Actions (login, alta de contenedor, fotos, solicitudes…)
│   ├── lib/                          ← llamadas a la API, tipos y formato de precios y fechas
│   └── proxy.ts                      ← protege /admin (sin sesión, manda al login)
└── .github/workflows/api.yml         ← publica la API en MonsterASP con cada push a main que toque backend/
```

Tres capas, con referencias en un solo sentido: **Presentación → Negocio → Datos**, y las tres usan **Common**. Cada capa registra lo suyo con un método de extensión, y `Program.cs` solo los llama:

```csharp
builder.Services.AddDataAccessLayer(builder.Configuration);
builder.Services.AddBusinessLayer();
```

## Cómo correrlo en tu compu

### Requisitos

- [.NET SDK 10](https://dotnet.microsoft.com/download) (`dotnet --version` → 10.x)
- [Node.js](https://nodejs.org/) 20 o más nuevo (`node -v`)
- SQL Server instalado y corriendo (Developer o Express)
- Una cuenta gratis de [Cloudinary](https://cloudinary.com/) para las fotos

> **Windows y rutas largas:** si al compilar aparece un error de que la ruta “supera el límite máximo”, cloná el repo en una carpeta corta (por ejemplo `C:\dev\arista-project`).

### 0. Configuración

**Backend: `appsettings`, como cualquier proyecto .NET.** En `Arista.PresentationLayer`:

| Archivo | Qué tiene | ¿Se sube? |
|---|---|---|
| `appsettings.json` | todas las claves, con los valores **vacíos** | Sí |
| `appsettings.Development.json` | los valores de **tu compu** (base, clave JWT) | **No** (`appsettings.*.json` está en el `.gitignore`) |

.NET lee primero `appsettings.json`, después `appsettings.{Entorno}.json` y al final las variables de entorno, y cada uno pisa al anterior. En tu compu el entorno es `Development` (lo pone `launchSettings.json`; `dotnet ef` también lo usa). Publicada, la API corre como `Production` y toma todo de las **variables de entorno de MonsterASP**: `ConnectionStrings__DefaultConnection`, `JwtSettings__SecretKey`, `Cors__AllowedOrigins__0`, `Admin__Email`, `Admin__Password`, `Cloudinary__CloudName`, `Cloudinary__ApiKey` y `Cloudinary__ApiSecret` (el `__` reemplaza a los dos puntos).

Cada integrante crea su `appsettings.Development.json` junto al `appsettings.json`:

```json
{
  "Logging": {
    "LogLevel": { "Default": "Information", "Microsoft.AspNetCore": "Warning" }
  },
  "ConnectionStrings": {
    "DefaultConnection": "Server=localhost;Database=Arista;Trusted_Connection=True;TrustServerCertificate=True"
  },
  "JwtSettings": {
    "SecretKey": "una-clave-larga-y-al-azar-de-al-menos-32-caracteres"
  },
  "Cors": {
    "AllowedOrigins": [ "http://localhost:3000" ]
  },
  "Admin": {
    "Email": "admin@ejemplo.com",
    "Password": "UnaClaveDePrueba1!"
  },
  "Cloudinary": {
    "CloudName": "tu-cloud-name",
    "ApiKey": "tu-api-key",
    "ApiSecret": "tu-api-secret"
  },
  "DataSeed": {
    "Enabled": true
  }
}
```

- Cloudinary: sin estos tres datos la API funciona, pero falla todo lo de fotos.
- Si tu instancia tiene nombre (por ejemplo SQL Express): `Server=localhost\SQLEXPRESS` (en JSON la barra va doble).
- Para usar LocalDB (viene con Visual Studio): `Server=(localdb)\MSSQLLocalDB`.
- Con usuario y contraseña de SQL Server (Docker o la nube): `Server=...;Database=Arista;User Id=...;Password=...;TrustServerCertificate=True`.
- `JwtSettings:SecretKey`: al menos 32 caracteres. Sin ella, la API no arranca y avisa qué falta.

**Frontend: `.env.local`, como cualquier proyecto Next.** En `frontend/`:

```powershell
Copy-Item .env.example .env.local
```

`.env.local` no se sube. Tiene `NEXT_PUBLIC_API_URL` (la API, terminada en `/api`) y `NEXT_PUBLIC_SITE_URL` (la dirección del sitio). En Vercel las dos se cargan en el panel del proyecto.

### 1. Backend

```bash
cd backend
dotnet restore
```

Instalá la herramienta de migraciones (queda fijada en `.config/dotnet-tools.json`, así todo el equipo usa la misma versión) y creá la base aplicando las migraciones. Las migraciones viven en la capa de datos (`--project`) y toman la configuración de la API (`--startup-project`). Después levantá la API:

```bash
dotnet tool restore
dotnet ef database update --project Arista.DataAccessLayer --startup-project Arista.PresentationLayer
dotnet run --project Arista.PresentationLayer
```

- API: <http://localhost:5080>
- Swagger: <http://localhost:5080/swagger>
- Prueba rápida: <http://localhost:5080/api/health> → `{ "status": "ok", ... }`

En desarrollo, al arrancar se cargan solos los datos de ejemplo (tipos de contenedor, un contenedor, dos solicitudes) y el usuario admin que pongas en `Admin:Email` y `Admin:Password` de tu `appsettings.Development.json`.

### 2. Frontend

En otra terminal:

```bash
cd frontend
npm install
npm run dev                    # toma NEXT_PUBLIC_API_URL de frontend/.env.local
```

Abrí <http://localhost:3000/contenedores> para ver el catálogo y <http://localhost:3000/login> para entrar al panel.

### Crear una migración (cuando agreguen un modelo)

1. Crear la clase en `DataAccessLayer/Models`.
2. Agregar su `DbSet` en `AppDbContext` (en plural).
3. Si hace falta, su configuración en `DataAccessLayer/Configurations` (`IEntityTypeConfiguration<T>`).
4. Crear la migración con un nombre que diga qué cambia, y revisarla antes de aplicarla:

```bash
dotnet ef migrations add AddProducts --project Arista.DataAccessLayer --startup-project Arista.PresentationLayer
dotnet ef database update --project Arista.DataAccessLayer --startup-project Arista.PresentationLayer
```

5. Avisar al equipo que hay una migración nueva.

### Comandos de migraciones

Todos se corren desde `backend/` y llevan siempre los mismos dos parámetros: `--project` (dónde están las migraciones: la capa de datos) y `--startup-project` (de dónde se toma la configuración: la API). La primera vez, `dotnet tool restore` instala `dotnet-ef` con la versión del repo.

| Para qué | Comando (agregarle `--project Arista.DataAccessLayer --startup-project Arista.PresentationLayer`) |
|---|---|
| Crear una migración | `dotnet ef migrations add AddProducts` |
| Aplicar las pendientes (crea la base si no existe) | `dotnet ef database update` |
| Ver cuáles hay y cuáles faltan (`Pending`) | `dotnet ef migrations list` |
| Revertir hasta una migración anterior | `dotnet ef database update InitialCreate` |
| Revertir todas | `dotnet ef database update 0` |
| Borrar la última migración (solo si **no** está aplicada; si lo está, revertirla antes) | `dotnet ef migrations remove` |
| Ver el SQL sin tocar la base | `dotnet ef migrations script --idempotent` |
| ¿Cambié un modelo y me olvidé la migración? | `dotnet ef migrations has-pending-model-changes` |
| Borrar la base entera (pide confirmación) | `dotnet ef database drop` |

Ejemplo completo:

```powershell
cd backend
dotnet ef migrations add AddProducts --project Arista.DataAccessLayer --startup-project Arista.PresentationLayer
```

Por defecto trabajan contra la base de tu `appsettings.Development.json`. Para aplicarlas a la base de la nube, cargá la cadena en la terminal (gana sobre el archivo) y borrala al terminar:

```powershell
$env:ConnectionStrings__DefaultConnection = "Server=...;Database=Arista;User Id=...;Password=..."
dotnet ef database update --project Arista.DataAccessLayer --startup-project Arista.PresentationLayer
Remove-Item Env:ConnectionStrings__DefaultConnection
```

## Usuario administrador

No hay usuario de prueba publicado en el repo. En tu compu, el admin se crea solo con el email y la contraseña que pongas en `Admin` de tu `appsettings.Development.json`. El de producción lo tiene el equipo.

## Cómo trabajamos

- Las tareas se organizan en historias de usuario (HU-01 a HU-24) en un tablero Kanban compartido.
- Ramas: `main` (lo publicado), `testing` y `dev`. Cada push a `main` publica el front en Vercel, y si toca `backend/`, también la API en MonsterASP.
- Mensajes de commit cortos que dicen qué se hizo: `se agrega catalogo`, `se corrige el formulario de cotizacion`.
- Nunca se suben `appsettings.Development.json`, `.env.local` ni claves reales.
