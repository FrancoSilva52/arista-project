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
proyecto-final/
├── backend/                                 ← solución .NET (ProyectoFinal.sln)
│   ├── ProyectoFinal.PresentationLayer/     ← Web API: Controllers, Middlewares, Extensions, Program.cs, appsettings
│   ├── ProyectoFinal.BusinessLayer/         ← Services y DTOs (reglas de negocio)
│   ├── ProyectoFinal.DataAccessLayer/       ← Data (DbContext), Models, Configurations, Repositories, Migrations
│   └── ProyectoFinal.Common/                ← lo que comparten todas las capas (PagedResult<T>)
├── frontend/                                ← app Next.js
│   ├── app/                                 ← rutas (page.tsx, layout.tsx)
│   ├── components/                          ← componentes reutilizables
│   ├── lib/api.ts                           ← instancia de Axios apuntando al backend
│   ├── actions/                             ← Server Actions ('use server')
│   ├── context/                             ← estado global (Context API) o stores
│   └── proxy.ts                             ← protege /dashboard/* (redirige a /login sin token)
├── docs/                                    ← convenciones, backlog, funcionalidades a futuro
├── .env.example                             ← plantilla de variables, sin valores reales (se sube)
├── .env.dev                                 ← tus variables locales (NO se sube; lo leen back y front)
└── README.md
```

Las referencias entre capas van en un solo sentido: **Presentación → Negocio → Datos**, y las tres usan **Common**.

## Cómo correrlo en tu compu

### Requisitos

- [.NET SDK 10](https://dotnet.microsoft.com/download) (`dotnet --version` → 10.x)
- [Node.js](https://nodejs.org/) 20 o más nuevo (`node -v`)
- SQL Server instalado y corriendo (Developer o Express; se administra con SQL Server Management Studio), o una base SQL Server en la nube (por ejemplo Azure SQL)
- La herramienta de migraciones, una sola vez: `dotnet tool install --global dotnet-ef`

> **Windows y rutas largas:** si al compilar aparece un error de que la ruta “supera el límite máximo”, cloná el repo en una carpeta corta (por ejemplo `C:\dev\proyecto-final`).

### 0. Variables de entorno: `.env.dev`

Toda la configuración local está en **un solo archivo, `.env.dev`, en la raíz del repo**. Lo leen los dos:

- **El backend**, al arrancar (`DotEnvLoader` en `Program.cs`). También funciona con `dotnet ef` y con Visual Studio.
- **El frontend**, desde `next.config.ts` (`NEXT_PUBLIC_API_URL`).

El `.env.dev` **no se sube** (está en `.gitignore`). Cada integrante arma el suyo a partir de la plantilla:

```powershell
Copy-Item .env.example .env.dev
```

Y completa los valores. Para la base, con tu usuario de Windows (sin contraseña):

```
ConnectionStrings__DefaultConnection=Server=localhost;Database=ProyectoFinal;Trusted_Connection=True;TrustServerCertificate=True
```

- Si tu instancia tiene nombre (por ejemplo SQL Express): `Server=localhost\SQLEXPRESS`.
- Para usar LocalDB (viene con Visual Studio): `Server=(localdb)\MSSQLLocalDB`.
- Con usuario y contraseña de SQL Server (Docker o la nube): `Server=...;Database=ProyectoFinal;User Id=...;Password=...;TrustServerCertificate=True`.
- `JwtSettings__SecretKey`: una clave larga y al azar, de al menos 32 caracteres. Sin ella, la API no arranca y avisa qué falta.

> El doble guion bajo (`__`) equivale a los dos puntos de `appsettings` (`ConnectionStrings:DefaultConnection`).
> Si una variable ya existe en el sistema, el `.env.dev` no la pisa. En la app publicada no hay `.env.dev`:
> las mismas variables se cargan en la plataforma (Vercel, Render, Azure…).

### 1. Backend

```bash
cd backend
dotnet restore
```

Creá la base aplicando las migraciones. La primera, `InitialCreate`, ya viene en el repo: crea la base `ProyectoFinal` (por ahora solo con la tabla `__EFMigrationsHistory`, porque todavía no hay modelos). Después levantá la API:

```bash
dotnet ef database update --project ProyectoFinal.DataAccessLayer --startup-project ProyectoFinal.PresentationLayer
dotnet run --project ProyectoFinal.PresentationLayer
```

- API: <http://localhost:5080>
- Swagger: <http://localhost:5080/swagger>
- Prueba rápida: <http://localhost:5080/api/health> → `{ "status": "ok", ... }`

### 2. Frontend

En otra terminal:

```bash
cd frontend
npm install
npm run dev                    # toma NEXT_PUBLIC_API_URL del .env.dev de la raíz
```

Abrí <http://localhost:3000>: la página de inicio llama a `/api/health` y muestra **Backend: ok** si todo está conectado.

### Crear una migración (cuando agreguen un modelo)

1. Crear la clase en `DataAccessLayer/Models`.
2. Agregar su `DbSet` en `AppDbContext` (en plural).
3. Si hace falta, su configuración en `DataAccessLayer/Configurations` (`IEntityTypeConfiguration<T>`).
4. Crear la migración con un nombre que diga qué cambia, y revisarla antes de aplicarla:

```bash
dotnet ef migrations add AddProducts --project ProyectoFinal.DataAccessLayer --startup-project ProyectoFinal.PresentationLayer
dotnet ef database update --project ProyectoFinal.DataAccessLayer --startup-project ProyectoFinal.PresentationLayer
```

5. Avisar al equipo que hay una migración nueva.

## Usuario de prueba

| Rol | Email | Contraseña |
|---|---|---|
| Admin | _completar_ | _completar (solo de prueba, nunca una real)_ |
| Usuario | _completar_ | _completar_ |

## Cómo trabajamos con Git

- Ramas fijas: `main` (lo publicado) y `develop` (donde se junta todo). Cada tarea en su rama, que sale de `develop` y vuelve a `develop` por pull request: `feature/12-login`, `fix/15-precio-negativo`.
- Mensajes de commit cortos y que digan qué cambia: `feat: agrega el alta de productos`, `fix: valida precio mayor a 0`.
- Nunca se sube `.env.dev` ni claves reales (solo `.env.example`, sin valores).

## Documentación

- [Convenciones del bootcamp](docs/convenciones-del-bootcamp.md)
- [Backlog e historias de usuario](docs/backlog.md)
- [Funcionalidades a futuro](docs/funcionalidades-a-futuro.md)
