# Nexari Lite — Frontend

Panel administrativo construido con **Next.js 16 (App Router)**, **React 19**, **TypeScript** y **Tailwind CSS 4**.

Consume la API real de `product-manager-backend` (NestJS) y la base de datos MySQL `preprivado`.

La interfaz usa la identidad visual **Nexari Lite**: morado principal `#3D2554`, fondos blancos y grises muy claros, bordes discretos y sombras suaves.

## Requisitos

1. MySQL en `localhost:3306` con la base `preprivado` y las tablas `usuarios` y `productos`.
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
| `/productos` | Listado y CRUD visual de productos               |
| `/proveedores` | Listado y CRUD visual de proveedores           |
| `/usuarios`  | Listado y CRUD visual de usuarios                |

No existe registro público: los usuarios se crean desde el panel o con la consulta SQL inicial del backend.

Los precios se muestran en quetzales guatemaltecos con el formato `Q 1,250.00` (moneda `GTQ`) y las fechas en formato `dd/MM/yyyy`.

## Endpoints consumidos

| Operación            | Método y ruta                     |
| -------------------- | --------------------------------- |
| Iniciar sesión       | `POST /auth/login`                |
| Listar usuarios      | `GET /usuarios`                   |
| Crear usuario        | `POST /usuarios`                  |
| Editar usuario       | `PATCH /usuarios/:id`             |
| Cambiar estado       | `PATCH /usuarios/:id/estado`      |
| Eliminar usuario     | `DELETE /usuarios/:id`            |
| Listar productos     | `GET /productos`                  |
| Consultar producto   | `GET /productos/:id`              |
| Crear producto       | `POST /productos`                 |
| Editar producto      | `PATCH /productos/:id`            |
| Cambiar estado       | `PATCH /productos/:id/estado`     |
| Eliminar producto    | `DELETE /productos/:id`           |
| Listar proveedores   | `GET /proveedores`                |
| Consultar proveedor  | `GET /proveedores/:id`            |
| Crear proveedor      | `POST /proveedores`               |
| Editar proveedor     | `PATCH /proveedores/:id`          |
| Cambiar estado       | `PATCH /proveedores/:id/estado`   |
| Eliminar proveedor   | `DELETE /proveedores/:id`         |

Las rutas están centralizadas en `services/api/endpoints.ts`; las peticiones pasan por `services/api/client.ts`.

## Estructura

```txt
app/                       Rutas App Router (grupos auth y dashboard)
components/                UI reutilizable, providers y layout administrativo
lib/types/                 Contratos de dominio
lib/validation/            Validaciones de formularios
lib/utils/                 Formato, errores y utilidades
modules/dashboard/         Vista del panel
modules/products/          Listado, filtros, tabla y formularios de productos
modules/suppliers/         Listado, filtros, tabla y formularios de proveedores
modules/users/             Listado, filtros, tabla y formularios de usuarios
services/api/              Cliente HTTP centralizado, configuración y errores
services/auth/             Inicio de sesión contra NestJS
services/products/         Operaciones HTTP de productos
services/suppliers/        Operaciones HTTP de proveedores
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
