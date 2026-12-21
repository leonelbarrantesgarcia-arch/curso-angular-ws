# curso-angular-ws

Monorepo con [Nx](https://nx.dev) para las aplicaciones del curso de Angular.

## Estructura

- `apps/` → aplicaciones. Cada app es solo el cascarón: configuración y rutas.
- `libs/<app>/frontend/` → el código de cada app:
  - `dashboard` (o `landing`) → páginas, rutas y servicios.
  - `shared` → lo que puede usar más de un componente. No depende de ninguna otra librería.
- `libs/<app>/backend/` → código de servidor, si la app lo necesita.
- Raíz del workspace → configuración global (Nx, TypeScript, ESLint, Prettier).

## Aplicaciones

| App     | Descripción                                               | Estado   |
| ------- | --------------------------------------------------------- | -------- |
| `bases` | Bases de Angular: componentes, signals, rutas y servicios | Completa |

## Configuración

- Angular con **esbuild** y **SCSS**, sin SSR
- **Vitest** para tests unitarios
- **ESLint** y **Prettier**

## Comandos

```sh
# Instalar dependencias
npm install

# Levantar una app en modo desarrollo
npx nx serve bases

# Compilar una app para producción
npx nx build bases

# Ver todos los comandos disponibles de una app
npx nx show project bases

# Ver el grafo de apps y librerías
npx nx graph
```

## Flujo de trabajo

La rama `main` está protegida: no se permiten commits directos y todo cambio entra por rama y Pull Request.

```sh
git switch main
git pull
git switch -c nombre-de-la-rama
# ...cambios...
git add .
git commit -m "Describe qué cambiaste"
git push -u origin nombre-de-la-rama
```

Luego se crea el Pull Request en GitHub hacia `main`.
