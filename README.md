# Material-Deportivo-Utr - Aplicación móvil

Aplicación móvil de préstamo de material deportivo creada con React Native y
Expo. Incluye una estructura inicial para autenticación, inventario, préstamos
y administración; las pantallas de inventario y administración se conectan al
backend cuando se definan sus contratos de respuesta.

## Requisitos

- Node.js LTS y npm
- Expo Go o un emulador Android/iOS

## Instalación

1. Copia `.env.example` como `.env` y configura la URL de la API.
2. Instala dependencias con `npm install`.
3. Inicia Expo con `npm start`.

También puedes usar `npm run android`, `npm run ios` o `npm run web`.

Las variables `EXPO_PUBLIC_*` se incorporan al bundle de la aplicación; no
guardes secretos en ellas. `.env` está excluido de Git.

## Flujo GitFlow sugerido

- `main`: versiones listas para producción.
- `develop`: integración de cambios.
- `feature/<nombre>`: nuevas funcionalidades.
- `release/<version>`: preparación de una versión.
- `hotfix/<nombre>`: correcciones urgentes en producción.

## Estructura

Consulta `src/` para componentes, contexto de sesión, navegación, pantallas,
servicios de API y constantes.
