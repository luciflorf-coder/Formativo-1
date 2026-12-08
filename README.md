# API REST - Gestión de Gremios y Aventureros

API RESTful desarrollada con **Node.js, Express y Sequelize** que implementa operaciones CRUD completas sobre una relación uno a muchos (`1:N`) entre **Escenarios** y **Artistas**.

## Requisitos Previos
* Node.js (v18 o superior)
* MySQL / MariaDB
* Cliente HTTP para pruebas (Thunder Client, Postman o cURL)

## Instalación y Configuración

1. **Clonar el repositorio e instalar dependencias:**
   ```bash
   git clone https://github.com/luciflorf-coder/Formativo-1.git
   cd api-gremios
   npm install
2. **Crea la base de datos:**
Crea una base de datos vacía en MySQL/MariaDB (por ejemplo, db_gremios) con cotejamiento utf8mb4_unicode_ci.
3. **Configurar variables de entorno:** Crea un archivo .env en la raíz del proyecto tomando como base .env.example y completa tus credenciales locales:
   ```bash
   PORT=3000
   DB_CONNECTION=mysql
   DB_HOST=localhost
   DB_PORT=3306
   DB_DATABASE=db_gremios
   DB_USERNAME= ""
   DB_PASSWORD= ""
   TOKEN_KEY=secret
4. **Ejecutar el servidor:**
   ```bash
   
   npm start
  El servidor quedará escuchando en `http://localhost:3000`

## Endpoints de la API

**Gremios (`/api/gremios`)**
* `GET /api/gremios` — Lista todos los germios con sus aventureros.
* `GET /api/gremios/:id` — Obtiene un gremio por ID.
* `POST /api/gremios` — Crea un gremio (`nombre`, `ciudadSede`).
* `PUT /api/gremios/:id` — Actualiza un gremio.
* `DELETE /api/gremios/:id` — Elimina un gremio.

**Aventureros (`/api/aventureros`)**
* `GET /api/aventureros` — Lista todos los aventureros con su gremio.
* `GET /api/aventureros/:id` — Obtiene un aventurero por ID.
* `POST /api/aventureros` — Crea un aventurero (`nombre`, `clase`, `gremioId`).
* `PUT /api/aventureros/:id` — Actualiza un aventurero.
* `DELETE /api/aventureros/:id` — Elimina un aventurero.
