# SprintDeck — Backend API

**Navigation / Navegación**
- **English:** [What the project does](#what-the-project-does) · [Tech Stack](#tech-stack) · [Roadmap](#roadmap) · [Local Installation](#local-installation)
- **Español:** [Qué hace el proyecto](#qué-hace-el-proyecto) · [Tecnologías](#tecnologías) · [Hoja de ruta](#hoja-de-ruta) · [Instalación local](#instalación-local)

---

## English

### What the project does

**SprintDeck** is a collaborative web app that helps teams organize projects, sprints, and daily tasks in a clear and simple way.

This repository contains the **REST API (backend)** of the application. It handles the server logic, database records, user accounts, and team permissions used by the SprintDeck web client.

### Tech Stack

- **Node.js** & **Express 5** — Web server and REST routing
- **TypeScript** — Static typing for safer development
- **MongoDB Atlas** & **Mongoose** — Cloud NoSQL database and ODM data modeling
- **Express Validator** — Request body and parameter validation middleware
- **bcrypt** — Password hashing for secure user authentication
- **JSON Web Tokens (`jsonwebtoken`)** — Stateless authentication tokens and route protection
- **Nodemailer** — Transactional email delivery for account confirmation
- **CORS** — Cross-Origin Resource Sharing whitelist configuration
- **Morgan** — HTTP request logger middleware for development
- **Dotenv** — Environment variable management
- **tsx** & **Nodemon** — Development server with automatic reload
- **Colors** — Readable console messages during development

### Roadmap

- [x] Initial server setup with Express and TypeScript
- [x] Database connection to MongoDB Atlas with Mongoose and environment variables
- [x] Project model, input validation middleware, and endpoints to create and list projects
- [x] Complete Project CRUD (get by ID, update, and delete with MongoId validation)
- [x] Task model with statuses, Project-Task relationship, and nested task creation endpoint
- [x] Project existence middleware (`req.project`), `Promise.allSettled` save optimization, and endpoint to list project tasks
- [x] Complete Task CRUD (get by ID, update, delete), task status updates, `router.param` middlewares (`taskExists`, `taskBelongsToProject`), and relation population
- [x] CORS configuration with `FRONTEND_URL` whitelist and HTTP request logging with Morgan
- [x] Initial User model, `/api/auth` router setup, and `dev:api` CORS mode for API clients
- [x] User registration endpoint (`POST /api/auth/create-account`) with input validation, duplicate check, and `bcrypt` password hashing
- [x] Email confirmation with 6-digit expiring token (`Token` model, `AuthEmail` with Nodemailer, and `POST /api/auth/confirm-account`)
- [x] Login endpoint (`POST /api/auth/login`) with `bcrypt` password verification and confirmation email resend for unconfirmed accounts
- [x] Confirmation code resend endpoint (`POST /api/auth/request-code`) and confirmation email link using `FRONTEND_URL`
- [x] Password recovery request endpoint (`POST /api/auth/forgot-password`) and reset email (`AuthEmail.sendPasswordResetToken`)
- [x] Password reset token validation (`POST /api/auth/validate-token`), password update (`POST /api/auth/update-password/:token`), and `Token` `expiresAt` TTL field
- [x] JWT generation on login (`generateJWT`) and `authenticate` middleware (`req.user`)
- [x] Project ownership (`manager`), `GET /api/auth/user` endpoint, and full project route protection with `authenticate`
- [x] Project `team` field and team collaboration endpoints (`TeamMemberController`: find by email, list, add, and remove members)
- [x] Role-based authorization (`hasAuthorization` middleware for Managers vs Collaborators and team project access)
- [x] Task status change history (`updatedBy` array on `Task` and populated user audit trail)
- [x] Collaborative task notes (`Note` model, `NoteController`, nested `/notes` routes, and populated notes)
- [x] User profile update (`PUT /api/auth/profile`) and password change (`POST /api/auth/update-password`) endpoints
- [x] Password verification endpoint (`POST /api/auth/check-password`) for critical actions
- [x] Cascade delete Mongoose middleware for projects, tasks, and notes, and `projectId` route refactoring with `hasAuthorization`

### Local Installation

1. Clone this repository and move into the project folder:
   ```bash
   git clone https://github.com/ThePuchadesProject/sprintdeck_backend.git
   cd sprintdeck_backend
   ```

2. Install the dependencies:
   ```bash
   npm install
   ```

3. Create your local environment file from the template:
   ```bash
   cp .env.example .env
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```
   By default, the API runs at `http://localhost:4000`.

---

## Español

### Qué hace el proyecto

**SprintDeck** es una aplicación web colaborativa pensada para que los equipos organicen sus proyectos, sprints y tareas del día a día de forma clara y sencilla.

Este repositorio contiene la **API REST (backend)** de la aplicación. Se encarga de la lógica del servidor, la persistencia de datos, las cuentas de usuario y los permisos de equipo que consume el cliente web de SprintDeck.

### Tecnologías

- **Node.js** y **Express 5** — Servidor web y rutas de la API REST
- **TypeScript** — Tipado estático durante el desarrollo
- **MongoDB Atlas** y **Mongoose** — Base de datos NoSQL en la nube y modelado de datos ODM
- **Express Validator** — Middleware de validación de datos de entrada
- **bcrypt** — Cifrado (hashing) de contraseñas para cuentas de usuario
- **JSON Web Tokens (`jsonwebtoken`)** — Tokens de autenticación y protección de rutas
- **Nodemailer** — Envío de emails transaccionales para confirmación de cuentas
- **CORS** — Configuración de lista blanca de orígenes permitidos
- **Morgan** — Registro por consola de peticiones HTTP en desarrollo
- **Dotenv** — Gestión de variables de entorno
- **tsx** y **Nodemon** — Recarga automática del servidor en desarrollo
- **Colors** — Mensajes legibles en consola

### Hoja de ruta

- [x] Configuración inicial del servidor con Express y TypeScript
- [x] Conexión a MongoDB Atlas con Mongoose y variables de entorno
- [x] Modelo de Proyecto, middleware de validación y endpoints para crear y listar proyectos
- [x] CRUD completo de Proyectos (obtener por ID, actualizar y eliminar con validación de MongoId)
- [x] Modelo de Tareas con estados, relación Proyecto-Tarea y endpoint anidado para crear tareas
- [x] Middleware de existencia de proyecto (`req.project`), optimización de guardado con `Promise.allSettled` y endpoint para listar tareas por proyecto
- [x] CRUD completo de Tareas (obtener por ID, actualizar, eliminar), cambio de estado, middlewares con `router.param` (`taskExists`, `taskBelongsToProject`) y población de relaciones (`populate`)
- [x] Configuración de CORS con lista blanca (`FRONTEND_URL`) y registro de peticiones HTTP con Morgan
- [x] Modelo inicial de Usuario, configuración de rutas `/api/auth` y modo `dev:api` en CORS para clientes REST
- [x] Endpoint de registro (`POST /api/auth/create-account`) con validación de campos, control de duplicados y hash de contraseña con `bcrypt`
- [x] Confirmación de cuenta por email con token de 6 dígitos y expiración (`Token`, `AuthEmail` con Nodemailer y `POST /api/auth/confirm-account`)
- [x] Endpoint de inicio de sesión (`POST /api/auth/login`) con verificación de contraseña (`bcrypt`) y reenvío de confirmación si la cuenta no está verificada
- [x] Endpoint para reenviar código de confirmación (`POST /api/auth/request-code`) y enlace de confirmación con `FRONTEND_URL`
- [x] Endpoint de solicitud de recuperación de contraseña (`POST /api/auth/forgot-password`) y email de restablecimiento (`AuthEmail.sendPasswordResetToken`)
- [x] Validación de token (`POST /api/auth/validate-token`), cambio de contraseña (`POST /api/auth/update-password/:token`) y campo TTL `expiresAt` en `Token`
- [x] Generación de JWT en login (`generateJWT`) y middleware `authenticate` (`req.user`)
- [x] Propiedad de proyectos (`manager`), endpoint `GET /api/auth/user` y protección completa de rutas con `authenticate`
- [x] Campo `team` en `Project` y endpoints de equipo (`TeamMemberController`: buscar por email, listar, añadir y eliminar miembros)
- [x] Autorización por roles (middleware `hasAuthorization` para Manager vs Colaborador y acceso de lectura al equipo)
- [x] Historial de cambios de estado en tareas (`updatedBy` en `Task` con usuario poblado)
- [x] Notas colaborativas en tareas (modelo `Note`, `NoteController`, rutas anidadas `/notes` y notas pobladas)
- [x] Endpoints de actualización de perfil (`PUT /api/auth/profile`) y cambio de contraseña (`POST /api/auth/update-password`)
- [x] Endpoint de verificación de contraseña (`POST /api/auth/check-password`) para acciones críticas
- [x] Middleware de borrado en cascada en Mongoose para proyectos, tareas y notas, y refactorización de rutas `projectId` con `hasAuthorization`

### Instalación local

1. Clona este repositorio y entra en la carpeta del proyecto:
   ```bash
   git clone https://github.com/ThePuchadesProject/sprintdeck_backend.git
   cd sprintdeck_backend
   ```

2. Instala las dependencias:
   ```bash
   npm install
   ```

3. Crea tu archivo local de variables de entorno a partir de la plantilla:
   ```bash
   cp .env.example .env
   ```

4. Inicia el servidor en modo desarrollo:
   ```bash
   npm run dev
   ```
   Por defecto, la API estará disponible en `http://localhost:4000`.

---

Developed by [The Puchades Project](https://thepuchadesproject.com) · MIT License
