# Product Manager — Frontend

Panel administrativo construido con **Next.js 16 (App Router)**, **React 19**, **TypeScript** y **Tailwind CSS 4**.

Consume la API real de `product-manager-backend` (NestJS) y la base de datos MySQL `preprivado`.

## Requisitos

1. MySQL en `localhost:3306` con la base `preprivado` y la tabla `usuarios`.
2. Backend NestJS ejecutándose en `http://localhost:3001`.
3. Frontend en `http://localhost:3000`.

## Inicio

```bash
# Terminal 1: backend
cd product-manager-backend
npm run start:dev

# Terminal 2: frontend
cd product-manager-frontend
npm run dev
```

El frontend usa `http://localhost:3001` por defecto. Para cambiarlo, copia `.env.example` a `.env.local` y ajusta `NEXT_PUBLIC_API_URL`.

## Scripts

```bash
npm run dev       # servidor de desarrollo
npm run build     # compilación de producción
npm run lint      # ESLint
npx tsc --noEmit  # verificación de tipos
```

## Rutas

| Ruta         | Descripción                                      |
| ------------ | ------------------------------------------------ |
| `/`          | Redirige a `/login`                              |
| `/login`     | Inicio de sesión contra MySQL                    |
| `/dashboard` | Indicadores de usuarios                          |
| `/usuarios`  | Listado y CRUD visual de usuarios                |

No existe registro público: los usuarios se crean desde el panel o con la consulta SQL inicial del backend.

## Endpoints consumidos

| Operación            | Método y ruta                     |
| -------------------- | --------------------------------- |
| Iniciar sesión       | `POST /auth/login`                |
| Listar usuarios      | `GET /usuarios`                   |
| Crear usuario        | `POST /usuarios`                  |
| Editar usuario       | `PATCH /usuarios/:id`             |
| Cambiar estado       | `PATCH /usuarios/:id/estado`      |
| Eliminar usuario     | `DELETE /usuarios/:id`            |

Las rutas están centralizadas en `services/api/endpoints.ts`; las peticiones pasan por `services/api/client.ts`.

## Estructura

```txt
app/                       Rutas App Router (grupos auth y dashboard)
components/                UI reutilizable, providers y layout administrativo
lib/types/                 Contratos de dominio
lib/validation/            Validaciones de formularios
lib/utils/                 Formato, errores y utilidades
modules/dashboard/         Vista del panel
modules/users/             Listado, filtros, tabla y formularios de usuarios
services/api/              Cliente HTTP centralizado, configuración y errores
services/auth/             Inicio de sesión contra NestJS
services/users/            Operaciones HTTP de usuarios
```

## Seguridad y sesión

- La sesión se mantiene **solo en memoria**; no se usa `localStorage` ni `sessionStorage`.
- No se almacenan contraseñas ni hashes en el frontend.
- El listado y las respuestas del backend nunca incluyen la contraseña.
- El backend aplica `scrypt` con sal antes de guardar una contraseña.
- No se implementan roles, permisos por roles ni JWT.

## Notas

- Las notificaciones usan `components/providers/toast-provider.tsx`.
- Las rutas con datos en cliente declaran `instant = false` para la validación de Cache Components.
- Next.js 16 no ejecuta ESLint durante `next build`; verifica `npm run lint` por separado.
