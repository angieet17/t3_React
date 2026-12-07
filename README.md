# 📚 Biblioteca – Plataforma Web

Aplicación web de biblioteca desarrollada como proyecto académico. Permite a los usuarios registrarse, iniciar sesión y consultar un catálogo de libros. Cuenta con autenticación mediante JWT, manejo de roles y un panel de administración para gestionar las funcionalidades disponibles según el tipo de usuario.

🌐 **Aplicación web:** https://t3-react-alpha.vercel.app/

⚙️ **API:** https://biblioteca-zus8.onrender.com

💚 **Estado de la API:** https://biblioteca-zus8.onrender.com/api/health

> ℹ️ El backend está desplegado en Render. Si lleva un tiempo sin recibir solicitudes, la primera petición puede tardar mientras el servicio vuelve a estar disponible.

---

## ✨ Funcionalidades

### 👥 Para visitantes y usuarios

- Registro de nuevos usuarios.
- Inicio y cierre de sesión.
- Autenticación mediante tokens JWT.
- Validación de acceso según el rol del usuario.
- Consulta del catálogo de libros.
- Integración con Open Library para consultar información de libros.
- Navegación por las diferentes secciones de la aplicación.
- Formulario de contacto con confirmación visual al enviar.

### 🛠️ Para administradores

- Acceso a un panel de administración.
- Visualización de información relacionada con la gestión de usuarios.
- Consulta de usuarios registrados mediante un endpoint protegido.
- Acceso a las secciones de administración disponibles en la aplicación.

### 🚧 Funcionalidades en desarrollo

La aplicación también contiene botones y secciones identificados con el mensaje **«Próximamente»**. Estos corresponden a funcionalidades que están contempladas en el diseño del proyecto, pero que todavía no se encuentran implementadas o habilitadas.

Por lo tanto, algunas opciones del panel de administración y del área de usuario aún no están disponibles.

---

## 🏗️ Arquitectura

El proyecto está organizado en dos partes principales: el frontend, encargado de la interfaz de usuario, y el backend, encargado de la lógica del servidor, la autenticación y la comunicación con la base de datos.

```text
┌──────────────────┐       HTTP / JSON       ┌──────────────────┐
│                  │ ──────────────────────► │                  │
│      React       │                         │   Node.js        │
│     + Vite       │ ◄────────────────────── │   + Express      │
│                  │                         │                  │
│     Vercel       │                         │     Render       │
└──────────────────┘                         └────────┬─────────┘
                                                     │
                                                     │ PostgreSQL
                                                     │
                                            ┌────────▼─────────┐
                                            │                  │
                                            │       Neon       │
                                            │                  │
                                            │   Base de datos  │
                                            └──────────────────┘
```

- **React + Vite:** se encargan de construir y mostrar la interfaz de la aplicación.
- **Node.js + Express:** gestionan las solicitudes, la lógica del servidor y los endpoints de la API.
- **Neon:** proporciona la base de datos PostgreSQL alojada en la nube.
- **JWT:** permite autenticar a los usuarios y controlar el acceso según sus roles.
- **Open Library:** proporciona información externa para la consulta del catálogo de libros.
- **Vercel y Render:** permiten desplegar el frontend y el backend, respectivamente.

---

## 💻 Tecnologías

| Capa | Tecnologías |
|---|---|
| Frontend | React, Vite, JavaScript |
| Interfaz | Material UI, CSS |
| Navegación | React Router |
| Backend | Node.js, Express |
| Base de datos | PostgreSQL, Neon |
| Seguridad | JWT, bcryptjs |
| Integración externa | Open Library |
| Despliegue | Vercel (frontend), Render (backend) |

---

## 📁 Estructura del repositorio

```text
T3_React/
│
├── backend/
│   ├── db/
│   ├── node_modules/
│   ├── src/
│   ├── .env
│   ├── .gitignore
│   ├── package-lock.json
│   └── package.json
│
├── frontend/
│   ├── node_modules/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   │
│   │   ├── feature/
│   │   │   ├── admin/
│   │   │   ├── auth/
│   │   │   ├── books/
│   │   │   ├── landing/
│   │   │   └── user/
│   │   │
│   │   ├── shared/
│   │   │   ├── components/
│   │   │   ├── contexts/
│   │   │   ├── hooks/
│   │   │   ├── services/
│   │   │   └── theme.js
│   │   │
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   │
│   ├── .gitignore
│   ├── .eslint.config.js
│   ├── index.html
│   ├── package-lock.json
│   ├── package.json
│   ├── vercel.json
│   └── vite.config.js
│
└── README.md
```

### 📌 Organización del frontend

El frontend está dividido por funcionalidades para facilitar el mantenimiento y la organización del código.

- **feature/admin:** contiene las funcionalidades relacionadas con la administración.
- **feature/auth:** contiene las funcionalidades de autenticación, como el registro y el inicio de sesión.
- **feature/books:** agrupa las funcionalidades relacionadas con los libros.
- **feature/landing:** contiene las vistas principales de la aplicación.
- **feature/user:** contiene las funcionalidades del usuario.
- **shared/components:** contiene componentes reutilizables.
- **shared/contexts:** permite compartir estados e información entre componentes.
- **shared/hooks:** agrupa hooks personalizados.
- **shared/services:** contiene servicios para la comunicación y gestión de datos.
- **shared/theme.js:** contiene la configuración del tema visual.

---

## ⚙️ Instalación en local

### 📋 Requisitos previos

- Node.js y npm.
- Git.
- Una cuenta en Neon con una base de datos PostgreSQL creada.
- Las variables de entorno necesarias para conectar el backend y el frontend.

### 1. 📥 Clonar el repositorio

```bash
git clone URL_DEL_REPOSITORIO
cd T3_React
```

### 2. 🔧 Configurar el backend

Ingresar a la carpeta del backend e instalar las dependencias:

```bash
cd backend
npm install
```

Crear un archivo `.env` dentro de la carpeta `backend`:

```env
DATABASE_URL=tu_conexion_de_neon
JWT_SECRET=tu_clave_secreta
FRONTEND_URL=http://localhost:5173
```

Iniciar el servidor:

```bash
npm run dev
```

El backend se ejecutará en el puerto configurado para el proyecto.

### 3. 🎨 Configurar el frontend

Abrir otra terminal, ingresar a la carpeta del frontend e instalar las dependencias:

```bash
cd frontend
npm install
```

Crear el archivo `.env` si es necesario y configurar la dirección del backend:

```env
VITE_API_URL=http://localhost:3000
```

Iniciar la aplicación:

```bash
npm run dev
```

Abrir en el navegador:

```text
http://localhost:5173
```

---

## 🔐 Variables de entorno

Las variables de entorno permiten configurar las conexiones y proteger información sensible del proyecto.

### Backend

| Variable | Descripción | Obligatoria |
|---|---|---|
| `DATABASE_URL` | Cadena de conexión a PostgreSQL alojado en Neon. | Sí |
| `JWT_SECRET` | Clave secreta utilizada para firmar los tokens JWT. | Sí |
| `FRONTEND_URL` | Dirección del frontend autorizada para la conexión. | Sí |

### Frontend

| Variable | Descripción | Obligatoria |
|---|---|---|
| `VITE_API_URL` | Dirección de la API del backend. | Sí |

> ⚠️ Las credenciales reales y los archivos `.env` no deben subirse al repositorio de GitHub.

---

## 🗄️ Base de datos

El proyecto utiliza **PostgreSQL**, alojado en **Neon**, un servicio de base de datos en la nube.

El backend se conecta a Neon mediante la variable `DATABASE_URL`, desde donde realiza las operaciones necesarias para consultar y gestionar la información de la aplicación.

La estructura de la base de datos contempla información relacionada con:

- Usuarios.
- Roles.
- Proyectos.
- Asignaciones.

---

## 🔌 API y comunicación

El frontend se comunica con el backend mediante solicitudes HTTP. La API procesa las solicitudes, aplica las validaciones correspondientes y consulta la base de datos cuando es necesario.

### ❤️ Verificar el estado del servidor

Se dispone de un endpoint de salud para comprobar que el backend está funcionando:

```http
GET /api/health
```

**URL:**

https://biblioteca-zus8.onrender.com/api/health

### 👮 Protección de endpoints

El backend utiliza middleware de autenticación y autorización para proteger las rutas que requieren iniciar sesión o tener permisos de administrador.

Por ejemplo, el endpoint de consulta de usuarios:

```http
GET /api/usuarios
```

Está protegido para que únicamente los administradores autorizados puedan acceder a esa información.

---

## 🚀 Despliegue

El proyecto se encuentra desplegado utilizando dos servicios:

### 🌐 Frontend – Vercel

- Plataforma: Vercel.
- Aplicación: https://t3-react-alpha.vercel.app/
- Contiene la interfaz desarrollada con React y Vite.

### ⚙️ Backend – Render

- Plataforma: Render.
- API: https://biblioteca-zus8.onrender.com
- Gestiona la lógica del servidor y la comunicación con Neon.

### 🗄️ Base de datos – Neon

- Motor: PostgreSQL.
- Servicio: Neon.
- Almacenamiento de la información utilizada por el backend.

---

## 🔒 Seguridad

- Las contraseñas se almacenan mediante hash utilizando bcryptjs.
- La autenticación se realiza mediante tokens JWT.
- Los tokens tienen un tiempo de expiración de 8 horas.
- Los endpoints protegidos requieren autenticación.
- Los permisos se verifican según el rol del usuario.
- Las variables de entorno permiten mantener protegidas las credenciales y claves secretas.

---

## 🚧 Limitaciones y mejoras futuras

Actualmente, algunas funcionalidades todavía se encuentran pendientes de desarrollo. Se identifican visualmente mediante botones con el mensaje **«Próximamente»**.

Entre las posibles mejoras se encuentran:

- Completar las funcionalidades pendientes del panel de administración.
- Implementar las secciones que todavía no están habilitadas para los usuarios.
- Ampliar las opciones de gestión del catálogo.
- Incorporar nuevas funcionalidades para mejorar la experiencia de navegación.

---

## 👩‍💻 Autoría

Proyecto académico desarrollado como parte del proceso de formación en desarrollo de software.

**GitHub:** [angieet17](https://github.com/angieet17)