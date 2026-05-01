# 🗺️ Sistema CRUD Full-Stack MVC – Distritos

Sistema de mantenimiento de distritos con arquitectura desacoplada, desarrollado como proyecto académico para SENATI.

---

## 📋 Descripción

Aplicación web Full-Stack para gestionar el catálogo de distritos del Perú. Permite realizar operaciones **CRUD** (Crear, Leer, Actualizar, Eliminar) con paginación, búsqueda multicriterio y procedimientos almacenados en base de datos.

---

## 🛠️ Tecnologías Utilizadas

### Backend
- **Node.js** – Entorno de ejecución
- **Express.js** – Framework web
- **mysql2** – Conexión a MySQL con soporte de Promesas
- **dotenv** – Variables de entorno
- **cors** – Control de acceso entre dominios
- **nodemon** – Reinicio automático en desarrollo

### Frontend
- **Vite** – Entorno de desarrollo rápido
- **JavaScript Vanilla** – Sin frameworks
- **Fetch API** – Consumo de endpoints REST
- **HTML5 + CSS3** – Manipulación dinámica del DOM

### Base de Datos
- **MySQL / MariaDB (XAMPP)** – Motor de base de datos
- **phpMyAdmin** – Administración visual

---

## 📁 Estructura del Proyecto

```
proyecto-distritos/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js                 ← Pool de conexión MySQL
│   │   ├── models/
│   │   │   └── distritoModel.js      ← Consultas SQL (CRUD + paginación)
│   │   ├── controllers/
│   │   │   └── distritoController.js ← Lógica de negocio y errores
│   │   └── routes/
│   │       └── distritoRoutes.js     ← Endpoints RESTful
│   ├── server.js                     ← Punto de entrada Express
│   ├── .env.example                  ← Plantilla de variables de entorno
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── main.js                   ← Lógica del listado principal
│   │   └── nuevo.js                  ← Lógica del formulario de alta
│   ├── index.html                    ← Grilla + buscador + paginación
│   ├── nuevo.html                    ← Formulario de registro
│   ├── vite.config.js                ← Proxy hacia el backend
│   └── package.json
│
└── database/
    └── schema.sql                    ← DDL + datos + procedimientos almacenados
```

---

## 🗄️ Base de Datos

**Nombre:** `ventas_db`

### Tabla `distritos`

| Campo | Tipo | Descripción |
|---|---|---|
| `id_dis` | INT AI PK | Identificador único |
| `nom_dis` | VARCHAR(100) | Nombre del distrito |
| `cod_postal` | VARCHAR(10) | Código postal |
| `poblacion` | INT UNSIGNED | Población del distrito |

### Procedimientos Almacenados

| Procedimiento | Descripción |
|---|---|
| `sp_listar_distritos` | Lista con paginación y búsqueda multicriterio |
| `sp_obtener_distrito` | Obtiene un distrito por ID |
| `sp_crear_distrito` | Inserta y devuelve el nuevo ID |
| `sp_actualizar_distrito` | Edita y devuelve filas afectadas |
| `sp_eliminar_distrito` | Elimina y devuelve filas afectadas |
| `sp_buscar_por_nombre` | Filtra solo por nombre |
| `sp_estadisticas_distritos` | Total, suma, promedio, máx y mín de población |

---

## ⚙️ Instalación y Configuración

### Requisitos previos
- Node.js v18 o superior
- XAMPP con MySQL/MariaDB activo
- Git

### 1 · Base de Datos

Importar en **phpMyAdmin → ventas_db → SQL** el archivo:

    database/schema.sql

Contiene la tabla, 50 registros de prueba y todos los procedimientos almacenados.

### 2 · Backend

    cd backend
    cp .env.example .env

Editar `.env`:

    DB_HOST=localhost
    DB_PORT=3306
    DB_USER=root
    DB_PASSWORD=
    DB_NAME=ventas_db
    PORT=3000

Instalar y ejecutar:

    npm install
    npm run dev

✅ Backend corriendo en http://localhost:3000

### 3 · Frontend

    cd frontend
    npm install
    npm run dev

✅ Frontend disponible en http://localhost:5173

---

## 🔌 API Endpoints

| Método | Endpoint | Descripción |
|---|---|---|
| GET | `/api/distritos` | Listar (soporta `?page=&limit=&q=`) |
| GET | `/api/distritos/:id` | Obtener un distrito |
| POST | `/api/distritos` | Crear distrito |
| PUT | `/api/distritos/:id` | Actualizar distrito |
| DELETE | `/api/distritos/:id` | Eliminar distrito |

### Ejemplo de respuesta paginada

    {
      "data": [
        {
          "id_dis": 1,
          "nom_dis": "Miraflores",
          "cod_postal": "15074",
          "poblacion": 85065
        }
      ],
      "meta": {
        "total": 50,
        "page": 1,
        "limit": 10,
        "totalPages": 5
      }
    }

---

## ✅ Funcionalidades

- ✔️ Listado de distritos con tabla dinámica
- ✔️ Paginación con navegación numerada
- ✔️ Búsqueda multicriterio por ID, nombre o código postal
- ✔️ Modal de edición inline sin recargar la página
- ✔️ Formulario de alta con validación
- ✔️ Eliminación con confirmación
- ✔️ Toast de notificaciones
- ✔️ Redirección automática tras registrar
- ✔️ Procedimientos almacenados en MySQL
- ✔️ Arquitectura MVC desacoplada

---

## 🚀 Comandos Rápidos

    # Backend
    cd backend && npm run dev

    # Frontend
    cd frontend && npm run dev

---

## 👨‍💻 Autor

Desarrollado como proyecto académico – **SENATI**
Curso: Desarrollo de Aplicaciones Web Full-Stack
Docente: Remigio Huarcaya Almeydagit init