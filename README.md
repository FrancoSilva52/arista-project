# Nombre de la app

> _Completar: qué hace la app en dos líneas. Qué problema resuelve y para quién._

## Integrantes

| Nombre | GitHub | Rol en el equipo |
|---|---|---|
| _Completar_ | _@usuario_ | _ej.: back, front, scrum master…_ |
| _Completar_ | | |
| _Completar_ | | |
| _Completar_ | | |
| _Completar_ | | |

## Links

- **Repositorio:** _completar con la URL del repo (público, o con los profes como colaboradores)_
- **App publicada:** _completar con la URL del frontend (Vercel u otra)_
- **API publicada:** _completar con la URL del backend_

## Tecnologías

| Parte | Tecnología |
|---|---|
| Backend | .NET 10, ASP.NET Core Web API (controladores), arquitectura en capas |
| Base de datos | SQL Server con Entity Framework Core 10 |
| Autenticación | JWT (Bearer) — _falta sumar usuarios con ASP.NET Core Identity_ |
| Documentación de la API | Swagger (Swashbuckle) en `/swagger` |
| Frontend | Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, Axios |
| Deploy | _Completar (Vercel para el front; Render, Railway, Azure… para el back). No AWS._ |

## Estructura del repositorio (monorepo)

```
arista/
├── backend/                          ← solución .NET (Arista.sln)
│   ├── .config/dotnet-tools.json     ← herramienta dotnet-ef (dotnet tool restore)
│   ├── Arista.PresentationLayer/     ← Web API: Controllers, Middlewares, Program.cs, appsettings
│   ├── Arista.BusinessLayer/         ← Services, DTOs y AddBusinessLayer() (reglas de negocio)
│   ├── Arista.DataAccessLayer/       ← EF Core: DbContext, Models, Configurations, Repositories, Migrations, AddDataAccessLayer()
│   └── Arista.Common/                ← lo que comparten todas las capas (PagedResult<T>)
├── frontend/                         ← app Next.js
│   ├── app/                          ← rutas (page.tsx, layout.tsx)
│   ├── components/                   ← componentes reutilizables
│   ├── lib/api.ts                    ← instancia de Axios apuntando al backend
│   ├── actions/                      ← Server Actions ('use server')
│   ├── context/                      ← estado global (Context API) o stores
│   ├── proxy.ts                      ← protege /dashboard/* (redirige a /login sin token)
│   └── .env.example                  ← plantilla de .env.local (NEXT_PUBLIC_API_URL)
├── docs/                             ← convenciones, backlog, funcionalidades a futuro
└── README.md
```

Tres capas, con referencias en un solo sentido: **Presentación → Negocio → Datos**, y las tres usan **Common**. Ninguna capa conoce a la de arriba.

Cada proyecto tiene solo los paquetes que usa: Entity Framework y SQL Server están en `DataAccessLayer`. La API solo suma `Microsoft.EntityFrameworkCore.Design`, que necesita `dotnet ef` en el proyecto de arranque (no se publica). Cada capa registra lo suyo con un método de extensión, y `Program.cs` solo los llama:

```csharp
builder.Services.AddDataAccessLayer(builder.Configuration);   // DbContext y repositorios
builder.Services.AddBusinessLayer();                          // servicios
```

## Cómo correrlo en tu compu

### Requisitos

- [.NET SDK 10](https://dotnet.microsoft.com/download) (`dotnet --version` → 10.x)
- [Node.js](https://nodejs.org/) 20 o más nuevo (`node -v`)
- SQL Server instalado y corriendo (Developer o Express; se administra con SQL Server Management Studio), o una base SQL Server en la nube (por ejemplo Azure SQL)

> **Windows y rutas largas:** si al compilar aparece un error de que la ruta “supera el límite máximo”, cloná el repo en una carpeta corta (por ejemplo `C:\dev\proyecto-final`).

### 0. Configuración

**Backend: `appsettings`, como cualquier proyecto .NET.** En `Arista.PresentationLayer`:

| Archivo | Qué tiene | ¿Se sube? |
|---|---|---|
| `appsettings.json` | todas las claves, con los valores **vacíos** | Sí |
| `appsettings.Development.json` | los valores de **tu compu** (base, clave JWT) | **No** (`appsettings.*.json` está en el `.gitignore`) |

.NET lee primero `appsettings.json`, después `appsettings.{Entorno}.json` y al final las variables de entorno, y cada uno pisa al anterior. En tu compu el entorno es `Development` (lo pone `launchSettings.json`; `dotnet ef` también lo usa). Publicada, la API corre como `Production` y toma todo de las **variables de entorno de la plataforma**: `ConnectionStrings__DefaultConnection`, `JwtSettings__SecretKey`, `Cors__AllowedOrigins__0` (el `__` reemplaza a los dos puntos).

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
  }
}
```

- Si tu instancia tiene nombre (por ejemplo SQL Express): `Server=localhost\SQLEXPRESS` (en JSON la barra va doble).
- Para usar LocalDB (viene con Visual Studio): `Server=(localdb)\MSSQLLocalDB`.
- Con usuario y contraseña de SQL Server (Docker o la nube): `Server=...;Database=Arista;User Id=...;Password=...;TrustServerCertificate=True`.
- `JwtSettings:SecretKey`: al menos 32 caracteres. Sin ella, la API no arranca y avisa qué falta.

**Frontend: `.env.local`, como cualquier proyecto Next.** En `frontend/`:

```powershell
Copy-Item .env.example .env.local
```

`.env.local` no se sube. En Vercel, `NEXT_PUBLIC_API_URL` se carga en el panel del proyecto.

### 1. Backend

```bash
cd backend
dotnet restore
```

Instalá la herramienta de migraciones (queda fijada en `.config/dotnet-tools.json`, así todo el equipo usa la misma versión) y creá la base aplicando las migraciones. La primera, `InitialCreate`, ya viene en el repo: crea la base `Arista` (por ahora solo con la tabla `__EFMigrationsHistory`, porque todavía no hay modelos). Las migraciones viven en la capa de datos (`--project`) y toman la configuración de la API (`--startup-project`). Después levantá la API:

```bash
dotnet tool restore
dotnet ef database update --project Arista.DataAccessLayer --startup-project Arista.PresentationLayer
dotnet run --project Arista.PresentationLayer
```

- API: <http://localhost:5080>
- Swagger: <http://localhost:5080/swagger>
- Prueba rápida: <http://localhost:5080/api/health> → `{ "status": "ok", ... }`

### 2. Frontend

En otra terminal:

```bash
cd frontend
npm install
npm run dev                    # toma NEXT_PUBLIC_API_URL de frontend/.env.local
```

Abrí <http://localhost:3000>: la página de inicio llama a `/api/health` y muestra **Backend: ok** si todo está conectado.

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

## Usuario de prueba

| Rol | Email | Contraseña |
|---|---|---|
| Admin | _completar_ | _completar (solo de prueba, nunca una real)_ |
| Usuario | _completar_ | _completar_ |

## Cómo trabajamos con Git

- Ramas fijas: `main` (lo publicado) y `develop` (donde se junta todo). Cada tarea en su rama, que sale de `develop` y vuelve a `develop` por pull request: `feature/12-login`, `fix/15-precio-negativo`.
- Mensajes de commit cortos y que digan qué cambia: `feat: agrega el alta de productos`, `fix: valida precio mayor a 0`.
- Nunca se suben `appsettings.Development.json`, `.env.local` ni claves reales.

## Documentación

- [Convenciones del bootcamp](docs/convenciones-del-bootcamp.md)
- [Backlog e historias de usuario](docs/backlog.md)
- [Plan de desarrollo](docs/plan-de-desarrollo.md)
- [Funcionalidades a futuro](docs/funcionalidades-a-futuro.md)
