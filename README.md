<div align="center">
  <h1>SprintDeck — Backend (REST API)</h1>
  <p><a href="#english">English</a> | <a href="#español">Español</a></p>
</div>

<p align="center">
  <img src="./docs/screenshots/sprintdeck_1.png" alt="SprintDeck - Login" width="49%" />
  <img src="./docs/screenshots/sprintdeck_2.png" alt="SprintDeck - My Projects" width="49%" />
</p>
<p align="center">
  <img src="./docs/screenshots/sprintdeck_3.png" alt="SprintDeck - Project Board" width="49%" />
  <img src="./docs/screenshots/sprintdeck_4.png" alt="SprintDeck - Task Details & Notes" width="49%" />
</p>

---

<a name="english"></a>

## English

Backend server and REST API for **SprintDeck**, a collaborative full-stack project, sprint, and task management application built with the MERN stack (MongoDB, Express, React, and Node.js).

### What the project does

This repository contains the server-side application responsible for managing users, projects, tasks, teams, and notes. The goal of this backend is to provide a secure and reliable REST API with account confirmation by email, JWT authentication, role-based access control (Manager and Collaborator), task status history tracking, and data validation.

### Tech Stack

* **Runtime & Framework:** Node.js, Express 5
* **Language:** TypeScript
* **Database & ODM:** MongoDB Atlas, Mongoose
* **Authentication & Security:** bcrypt, jsonwebtoken (JWT)
* **Email:** Nodemailer
* **Validation:** express-validator
* **Middleware & Logging:** cors, morgan
* **Utilities & Development Tools:** dotenv, colors, Nodemon, tsx

### Roadmap

- [x] Initial server setup with Express, TypeScript, and Nodemon
- [x] MongoDB Atlas connection with Mongoose and environment variables
- [x] MVC architecture with Project, Task, User, Token, and Note models
- [x] Full CRUD for projects and tasks with nested resource routing
- [x] Route parameter middlewares for project and task validation
- [x] Request validation with express-validator
- [x] User registration, password hashing, and 6-digit email verification tokens
- [x] Password reset flow and transactional emails with Nodemailer
- [x] JWT authentication middleware and protected routes
- [x] Team collaboration endpoints and role-based authorization (Manager vs Collaborator)
- [x] Task status change history and collaborative notes with cascade deletion
- [x] User profile updates, password changes, and password verification before deleting projects

### Local Installation

1. Clone this repository:
   ```bash
   git clone https://github.com/ThePuchadesProject/sprintdeck_backend.git
   cd sprintdeck_backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure your environment variables using the template:
   ```bash
   cp .env.example .env
   ```
   Open `.env` and fill in `PORT`, `DATABASE_URL`, `FRONTEND_URL`, `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, and `JWT_SECRET`.

4. Start the development server:
   ```bash
   npm run dev
   ```
   The API will run locally at `http://localhost:4000` (or you can run `npm run dev:api` without Nodemon).

---

<a name="español"></a>

## Español

Servidor backend y REST API para **SprintDeck**, una aplicación full-stack colaborativa para gestionar proyectos, sprints y tareas construida con el stack MERN (MongoDB, Express, React y Node.js).

### Qué hace el proyecto

Este repositorio contiene la parte del servidor encargada de gestionar usuarios, proyectos, tareas, equipos y notas. El objetivo de este backend es ofrecer una REST API segura y fiable con confirmación de cuentas por email, autenticación mediante JWT, control de acceso por roles (Manager y Colaborador), historial de cambios de estado en tareas y validación de datos.

### Tech Stack

* **Entorno y Framework:** Node.js, Express 5
* **Lenguaje:** TypeScript
* **Base de datos y ODM:** MongoDB Atlas, Mongoose
* **Autenticación y Seguridad:** bcrypt, jsonwebtoken (JWT)
* **Envío de emails:** Nodemailer
* **Validación:** express-validator
* **Middleware y Logging:** cors, morgan
* **Utilidades y Herramientas de desarrollo:** dotenv, colors, Nodemon, tsx

### Roadmap

- [x] Configuración inicial del servidor con Express, TypeScript y Nodemon
- [x] Conexión a MongoDB Atlas con Mongoose y variables de entorno
- [x] Arquitectura MVC con modelos de Project, Task, User, Token y Note
- [x] CRUD completo de proyectos y tareas con enrutamiento de recursos anidados
- [x] Middlewares de parámetros de ruta para validar proyectos y tareas
- [x] Validación de peticiones con express-validator
- [x] Registro de usuarios, hashing de contraseñas y tokens de verificación de 6 dígitos
- [x] Flujo de recuperación de contraseña y emails transaccionales con Nodemailer
- [x] Middleware de autenticación JWT y rutas protegidas
- [x] Endpoints de equipo colaborador y autorización por roles (Manager vs Colaborador)
- [x] Historial de cambios de estado en tareas y notas colaborativas con borrado en cascada
- [x] Edición de perfil, cambio de contraseña y verificación de contraseña antes de eliminar proyectos

### Instalación local

1. Clona este repositorio:
   ```bash
   git clone https://github.com/ThePuchadesProject/sprintdeck_backend.git
   cd sprintdeck_backend
   ```

2. Instala las dependencias:
   ```bash
   npm install
   ```

3. Configura tus variables de entorno a partir de la plantilla:
   ```bash
   cp .env.example .env
   ```
   Abre el archivo `.env` y completa `PORT`, `DATABASE_URL`, `FRONTEND_URL`, `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` y `JWT_SECRET`.

4. Inicia el servidor de desarrollo:
   ```bash
   npm run dev
   ```
   La API estará disponible localmente en `http://localhost:4000` (también puedes usar `npm run dev:api` sin Nodemon).

---

## Author / Autor

* **The Puchades Project** - [thepuchadesproject.com](https://thepuchadesproject.com)
