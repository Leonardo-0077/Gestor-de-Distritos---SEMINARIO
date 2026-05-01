# Sistema CRUD Full-Stack MVC – Distritos

> **Stack:** Node.js · Express · MySQL2 · Vite · Vanilla JS

---

## 📁 Estructura de Carpetas

```
proyecto-distritos/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js               ← Pool de conexión MySQL (Promesas)
│   │   ├── models/
│   │   │   └── distritoModel.js    ← Consultas SQL (CRUD + paginación)
│   │   ├── controllers/
│   │   │   └── distritoController.js ← Lógica de negocio y errores
│   │   └── routes/
│   │       └── distritoRoutes.js   ← Endpoints RESTful
│   ├── server.js                   ← Punto de entrada Express
│   ├── .env.example                ← Variables de entorno (plantilla)
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── main.js                 ← Lógica del listado (index)
│   │   └── nuevo.js               ← Lógica del formulario de alta
│   ├── index.html                  ← Grilla + buscador + paginación
│   ├── nuevo.html                  ← Formulario de registro
│   ├── vite.config.js              ← Proxy hacia el backend
│   └── package.json
│
└── database/
    └── schema.sql                  ← DDL + 30 registros de prueba
```

---

## 🗄️ 1 · Base de Datos

```bash
# Importar esquema y datos de prueba
mysql -u root -p < database/schema.sql
```

---

## ⚙️ 2 · Configurar el Backend

```bash
cd backend

# Copiar variables de entorno y editarlas
cp .env.example .env
# → Edita .env con tu host, usuario y contraseña de MySQL

# Instalar dependencias
npm install

# Ejecutar en modo desarrollo (nodemon)
npm run dev

# ✅  Backend corriendo en http://localhost:3000
```

### Variables de entorno (`.env`)

| Variable      | Valor por defecto | Descripción              |
|---------------|-------------------|--------------------------|
| `DB_HOST`     | `localhost`       | Host del servidor MySQL  |
| `DB_PORT`     | `3306`            | Puerto MySQL             |
| `DB_USER`     | `root`            | Usuario MySQL            |
| `DB_PASSWORD` | _(vacío)_         | Contraseña MySQL         |
| `DB_NAME`     | `ventas_db`       | Nombre de la base        |
| `PORT`        | `3000`            | Puerto del servidor Node |

---

## 🖥️ 3 · Ejecutar el Frontend

```bash
cd frontend

# Instalar dependencias
npm install

# Iniciar Vite (modo desarrollo)
npm run dev

# ✅  Frontend disponible en http://localhost:5173
```

> El proxy de Vite redirige `/api/*` → `http://localhost:3000/api/*` automáticamente, sin problemas de CORS.

---

## 🔌 API Endpoints

| Método | URL                          | Descripción                              |
|--------|------------------------------|------------------------------------------|
| GET    | `/api/distritos`             | Listar (soporta `?page=&limit=&q=`)      |
| GET    | `/api/distritos/:id`         | Obtener un distrito                      |
| POST   | `/api/distritos`             | Crear distrito                           |
| PUT    | `/api/distritos/:id`         | Actualizar distrito                      |
| DELETE | `/api/distritos/:id`         | Eliminar distrito                        |

### Ejemplo de respuesta paginada

```json
{
  "data": [
    { "id_dis": 1, "nom_dis": "Miraflores", "cod_postal": "15074" }
  ],
  "meta": {
    "total": 30,
    "page": 1,
    "limit": 10,
    "totalPages": 3
  }
}
```

---

## ✅ Funcionalidades

- **CRUD completo**: crear, leer, editar y eliminar distritos.
- **Paginación** con navegación numerada y botones anterior/siguiente.
- **Búsqueda multicriterio** por ID, nombre o código postal (`LIKE %q%`).
- **Modal de edición** inline sin recargar la página.
- **Validación** de campos en el formulario de alta.
- **Toast de notificaciones** para confirmar acciones.
- **Redirección automática** al index tras registrar un nuevo distrito.
