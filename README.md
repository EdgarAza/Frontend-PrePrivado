# Product Manager — Frontend

Panel administrativo construido con **Next.js 16 (App Router)**, **React 19**, **TypeScript** y **Tailwind CSS 4**.

## Estado actual

La aplicación funciona con **datos temporales de demostración** aislados en `services/*/mock-*.service.ts`. No se conecta a MySQL ni inventa endpoints del backend.

Cuando el backend NestJS exponga su API:

1. Copia `.env.example` a `.env.local`.
2. Define `NEXT_PUBLIC_API_URL` con la URL base real.
3. Completa el mapa de rutas en `services/api/endpoints.ts`.
4. La selección de servicios en `services/index.ts` cambiará automáticamente a las implementaciones `backend-*.service.ts`.

> Si `NEXT_PUBLIC_API_URL` está vacía, se usa el modo demostración.

## Scripts

```bash
npm run dev     # servidor de desarrollo
npm run build   # compilación de producción
npm run lint    # ESLint
npx tsc --noEmit # verificación de tipos
```

Abre [http://localhost:3000](http://localhost:3000). Si el backend también usa el puerto 3000, ejecútalo en otro puerto o configura `NEXT_PUBLIC_API_URL` con el puerto correspondiente.

## Rutas

| Ruta         | Descripción                                  |
| ------------ | -------------------------------------------- |
| `/`          | Redirige a `/login`                          |
| `/login`     | Inicio de sesión con validación              |
| `/register`  | Registro con confirmación de contraseña      |
| `/dashboard` | Indicadores del catálogo                     |
| `/productos` | Búsqueda, filtros y CRUD visual de productos |

## Estructura

```txt
app/                       Rutas App Router (grupos auth y dashboard)
components/                UI reutilizable, providers y layout administrativo
lib/types/                 Contratos de dominio
lib/validation/            Validaciones de formularios
lib/utils/                 Formato, errores y utilidades
modules/dashboard/         Vista del panel
modules/products/          Listado, filtros, tabla y formularios
services/api/              Cliente HTTP centralizado, configuración y errores
services/auth/             Servicios reales y mock de autenticación
services/products/         Servicios reales y mock de productos
```

## Seguridad y sesión

- El token se mantiene **solo en memoria** (`services/api/client.ts`).
- No se usa `localStorage` ni `sessionStorage`.
- No se guardan contraseñas ni claves en el frontend.
- El cliente HTTP centralizado es el único punto que construye peticiones.

## Notas

- Las validaciones y estados de carga/error están implementados en todas las pantallas.
- Las notificaciones usan el proveedor de toast en `components/providers/toast-provider.tsx`.
- Next.js 16 no ejecuta ESLint durante `next build`; verifica `npm run lint` por separado.
- Las rutas de sesión y datos en cliente declaran `instant = false` para omitir la validación de navegación instantánea de Cache Components.
