# NetMO

Sistema web para gestionar el **inventario de notebooks** de una institución educativa: consulta de disponibilidad, reservas (individuales y por lote), préstamos y devoluciones, reporte de fallas con seguimiento por tickets y control de demoras con bloqueos automáticos.

🌐 **publicada:** https://netmo.martin-cosmelli-galvan.workers.dev/

## Características

- **Roles** con autorización validada en el backend:
  - `alumno`: reserva una notebook por vez, ve sus préstamos y reporta fallas.
  - `profesor`: lo anterior, más reservas múltiples y lotes (mínimo 3 equipos) sujetos a aprobación.
  - `admin`: aprueba registros y lotes, registra entregas y devoluciones, administra inventario, usuarios, tickets y bloqueos.
- **Registro público con aprobación**: las solicitudes quedan `pendientes` hasta que un administrador las aprueba o rechaza. El rol se deriva del dominio del correo (`@bue.edu.ar` → profesor, `@alu.bue.edu.ar` → alumno; `@gmail.com` lo define el admin).
- **Reservas con reglas de negocio**: lunes a viernes, 08:00–11:50 y 13:30–17:40 (`America/Argentina/Buenos_Aires`), solo fechas futuras, asignación transaccional de equipos.
- **Préstamos** con vencimiento a las 8 horas, cuenta regresiva y recordatorios por correo configurables (0, 15, 30 o 60 minutos).
- **Demoras y bloqueos**: cada devolución tardía se registra; a las 5 el usuario se bloquea automáticamente por 7 días.
- **Tickets de fallas** con hilo de respuestas; el estado de la notebook (mantenimiento/disponible) se actualiza solo.
- **Inventario administrable**: carros, ubicaciones y alta consecutiva de notebooks.
- **Recuperación de contraseña por correo** (Brevo o Google Apps Script), límite de intentos de login y tokens firmados HS256 de 12 horas.
- **Baja de cuentas con anonimización** (conserva el historial sin datos personales) y **backup/restauración** desde administración.
- Tema claro/oscuro e identidad visual por rol.

## Stack

| Capa | Tecnología |
| --- | --- |
| Frontend | HTML5, CSS3 y JavaScript nativo (`frontend/`) |
| API | Node.js ≥ 22, módulo HTTP nativo, CommonJS |
| Base de datos | PostgreSQL 16 con `pg` (`Pool`) |
| Correo | Brevo (`brevo`) o Google Apps Script (`gas`) |
| Deploy | Render (API) · Neon (PostgreSQL) · Cloudflare Pages / Netlify (frontend) |

La única dependencia de runtime es `pg`.

## Estructura

```text
netmo/
├── frontend/            index.html, app.js, styles.css, config.js
├── backend/
│   ├── server.js        servidor HTTP, CORS y frontend estático en desarrollo
│   ├── routes.js        resolución de método + ruta
│   ├── controllers/     lectura JSON, autenticación y despacho
│   ├── services/        reglas de negocio (auth, reservas, mail, backup, bloqueos…)
│   ├── data/            pool PostgreSQL y transacciones
│   ├── scripts/         migrate/seed, smoke, integración, chequeos estáticos
│   └── test/            pruebas con node:test
├── database/
│   ├── schema.sql       tablas, tipos, triggers y vistas
│   ├── migrations/      migraciones SQL incrementales (001–018)
│   ├── seed.sql         datos iniciales
│   └── scripts/         backup con pg_dump
├── specs/               especificaciones de cada cambio
├── PROYECTO.md          descripción funcional completa
├── STACK.md · DEPLOY.md
├── render.yaml · netlify.toml
└── .env.example
```

## Requisitos

- Node.js 22 o superior
- PostgreSQL 16 accesible mediante `DATABASE_URL`
- `pg_dump` / `pg_restore` (solo para los backups opcionales)

## Puesta en marcha local

```sh
cp .env.example .env        # completar DATABASE_URL y las contraseñas del seed
npm ci --prefix backend
npm run db:migrate          # aplica el esquema y las migraciones
npm run db:seed             # carga cuentas e inventario de ejemplo (una sola vez)
npm run dev                 # API + frontend en http://localhost:3000
```

En desarrollo, si `JWT_SECRET` está vacío se genera uno temporal; en producción es obligatorio. El frontend toma la URL de la API desde `frontend/config.js` (`localhost:3000` en local, la API de Render en producción).

## Vista de demostración

La demo pública e interactiva está disponible en [`frontend/demo/`](./frontend/demo/) y, en el sitio publicado, en https://netmo.martin-cosmelli-galvan.workers.dev/demo/index.html. Simula las pantallas de alumno, profesor y administración con datos ficticios en memoria; no carga `app.js` ni `config.js`, ni consulta o modifica la API o la base de datos.

## Variables de entorno

| Variable | Descripción |
| --- | --- |
| `DATABASE_URL` | Cadena de conexión PostgreSQL (`sslmode=require` en Neon) |
| `PORT` | Puerto de la API (3000 por defecto) |
| `CORS_ORIGIN` | Origen(es) permitidos del frontend, separados por coma |
| `JWT_SECRET` | Secreto HMAC de los tokens (obligatorio en producción) |
| `LOGIN_LOCK_MINUTES` | Bloqueo tras 5 intentos fallidos (mín. 1, default 2) |
| `CRON_SECRET` | Secreto del endpoint de recordatorios (obligatorio en producción) |
| `MAIL_PROVIDER` | `brevo`, `gas` o `console` (solo desarrollo) |
| `MAIL_API_KEY` · `MAIL_GAS_URL` · `MAIL_GAS_SECRET` | Credenciales según proveedor |
| `MAIL_FROM_EMAIL` · `MAIL_FROM_NAME` | Remitente de los correos |
| `NETMO_SEED_*_PASSWORD` | Cuatro contraseñas del seed (alumno, profesor, profesor de redes, admin) |

> No se publican credenciales de ejemplo: definí contraseñas privadas y no versiones el `.env`.

## Scripts

| Comando | Acción |
| --- | --- |
| `npm run dev` | API en modo watch, sirviendo también el frontend |
| `npm start` | Migra y levanta la API (producción) |
| `npm run db:migrate` | Aplica migraciones pendientes |
| `npm run db:seed` | Carga el seed (se registra para no repetirse) |
| `npm test` | Pruebas del backend (`node --test`) |
| `npm run smoke` | Prueba de humo contra la API |
| `npm run mail:test` | Verifica la configuración de correo |

## API

Endpoints principales (todos bajo `/api`, salvo `/health`):

| Área | Rutas |
| --- | --- |
| Auth | `POST /auth/login`, `/auth/register`, `/auth/refresh`, `/auth/forgot`, `/auth/reset`, `/auth/change-password` · `GET /me` |
| Reservas | `GET/POST /reservations`, `DELETE /reservations/:code` |
| Préstamos | `GET /loans` |
| Tickets | `GET/POST /tickets`, `PATCH /tickets/:code`, `GET/POST /tickets/:code/replies` |
| Preferencias | `GET/PATCH /preferences` |
| Admin | `/admin/users`, `/admin/carros`, `/admin/ubicaciones`, `/admin/notebooks`, `/admin/reservations`, `/admin/loans`, `/admin/returns`, `/admin/tickets`, `/admin/late-returns`, `/admin/backup`, `/admin/restore` |
| Interno | `POST /internal/reminders` (cabecera `x-cron-secret`) |

El listado completo está en [`backend/routes.js`](./backend/routes.js).

## Modelo de datos

Tablas principales: `users`, `user_preferences`, `password_resets`, `ubicaciones`, `carros`, `notebooks`, `reservations`, `reservation_notebooks`, `loans`, `returns`, `tickets`, `ticket_replies`, `late_returns` y `audit_log`. Las reglas horarias, el cómputo de demoras y la vista de tardanzas viven en triggers y funciones de PostgreSQL. Detalles en [`database/README.md`](./database/README.md).

## Despliegue

1. **Neon**: crear una base PostgreSQL 16 y ejecutar `npm run db:migrate` / `db:seed` desde un entorno seguro.
2. **Render**: importar el repo con [`render.yaml`](./render.yaml) y completar `DATABASE_URL`, `CORS_ORIGIN` y las variables de correo. Verifica `/health` y migra automáticamente al iniciar.
3. **Frontend**: publicar `frontend/` en Cloudflare Pages o Netlify ([`netlify.toml`](./netlify.toml)).
4. **Recordatorios**: configurar un cron externo (p. ej. cron-job.org) que haga `POST https://<API>/api/internal/reminders` con `x-cron-secret`.

Guía paso a paso en [DEPLOY.md](./DEPLOY.md).

## Documentación adicional

- [PROYECTO.md](./PROYECTO.md): roles, flujos y reglas de negocio en detalle.
- [STACK.md](./STACK.md): decisiones tecnológicas.
- [`specs/`](./specs): especificaciones de cada cambio funcional y de seguridad.
