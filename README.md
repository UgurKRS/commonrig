# CommonRig

Aplicación web para que los músicos se presten instrumentos y equipo de forma gratuita. Trabajo Final del Máster Universitario en Desarrollo de Sitios y Aplicaciones Web de la UOC, curso 2026-2027.

## Estructura del repositorio

- `backend/` con la API REST (Laravel 13 y Laravel Sanctum)
- `frontend/` con la aplicación Angular 22

## Requisitos

- PHP 8.3 y Composer 2
- MySQL o MariaDB (por ejemplo, con XAMPP)
- Node.js 24 y npm
- Angular CLI 22 (`npm install -g @angular/cli`)
- Git

## Instalación en local

Clonar el repositorio.

```
git clone https://github.com/UgurKRS/commonrig.git
cd commonrig
```

Crear una base de datos vacía llamada `commonrig` con el cotejamiento `utf8mb4_unicode_ci`. Con XAMPP se puede hacer desde phpMyAdmin (http://localhost/phpmyadmin). El archivo `.env.example` ya está preparado para MySQL con el usuario `root` sin contraseña. Si tu MySQL usa otros datos, cámbialos en `.env` después de copiarlo.

Instalar y arrancar el backend.

```
cd backend
composer install
copy .env.example .env
php artisan key:generate
php artisan migrate --seed
php artisan serve
```

En Linux o macOS se usa `cp .env.example .env`. La API queda disponible en http://127.0.0.1:8000/api.

Instalar y arrancar el frontend, en otra terminal.

```
cd frontend
npm install
ng serve
```

La aplicación se abre en http://localhost:4200.

## Cuentas de prueba

`php artisan migrate --seed` crea las categorías, varios usuarios y algunos equipos de ejemplo. Todas las cuentas tienen la contraseña `password` y solo sirven para probar en local.

| Email | Rol |
|-------|-----|
| admin@commonrig.net | Administrador |
| moderator@commonrig.net | Moderador |
| marta@commonrig.net | Músico, con 3 equipos |
| jordi@commonrig.net | Músico, con 2 equipos |

## API

La API siempre responde en JSON. Las rutas con token necesitan la cabecera `Authorization: Bearer <token>`, con el token que devuelven el registro y el login.

| Método | Ruta | Acceso | Datos de entrada | Respuestas |
|--------|------|--------|------------------|------------|
| POST | `/register` | Público | `name`, `email`, `password` (mín. 8), `city` | 201 usuario y token, 422 datos no válidos o email ya registrado |
| POST | `/login` | Público, 5 intentos por minuto | `email`, `password` | 200 usuario y token, 422 credenciales incorrectas, 403 cuenta bloqueada, 429 demasiados intentos |
| POST | `/logout` | Con token | Ninguno | 200, el token deja de valer |
| GET | `/me` | Con token | Ninguno | 200 datos del usuario, 401 sin token válido |
| GET | `/categories` | Público | Ninguno | 200 lista de categorías ordenada por nombre |
| GET | `/gear-items` | Público | Ninguno | 200 lista del equipo visible con su categoría y propietario |
| GET | `/gear-items/{id}` | Público | Ninguno | 200 un equipo, 404 si no existe o está oculto |
| POST | `/gear-items` | Con token | `category_id`, `brand`, `model`, `condition` (new, very_good, good o fair), `is_available` (opcional) | 201 equipo creado, 422 datos no válidos |
| PUT | `/gear-items/{id}` | Con token, solo el propietario | Los mismos que en POST | 200 equipo actualizado, 403 si no es el propietario, 422 datos no válidos |
| DELETE | `/gear-items/{id}` | Con token, solo el propietario | Ninguno | 200, 403 si no es el propietario |

## Estado del proyecto

PEC3 (diciembre de 2026). El backend ya usa MySQL y tiene el registro y el inicio de sesión con tokens de Sanctum, las categorías y la API del equipo. Cualquiera puede ver el catálogo, y solo el propietario de un equipo puede editarlo o borrarlo. En el frontend ya se puede ver el catálogo, crear una cuenta, iniciar sesión y añadir equipo.
