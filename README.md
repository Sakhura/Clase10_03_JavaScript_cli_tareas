# 📋 Gestor de Tareas CLI

Aplicación de línea de comandos para gestionar tareas, construida con **Node.js**. Permite agregar, ver, completar y eliminar tareas desde la terminal de forma interactiva.

---

## 🚀 Tecnologías utilizadas

| Paquete | Versión | Descripción |
|---|---|---|
| [inquirer](https://www.npmjs.com/package/inquirer) | ^13.3.0 | Menús interactivos en la terminal |
| [chalk](https://www.npmjs.com/package/chalk) | ^5.6.2 | Colores y estilos en la consola |

---

## 📁 Estructura del proyecto

```
cli-tareas/
├── app.js          # Lógica principal de la aplicación
├── package.json    # Configuración del proyecto y dependencias
└── README.md       # Este archivo
```

---

## ⚙️ Instalación

**1. Clona o descarga el proyecto**

```bash
git clone <url-del-repositorio>
cd cli-tareas
```

**2. Instala las dependencias**

```bash
npm install
```

---

## ▶️ Cómo ejecutar

```bash
npm start
```

O también directamente:

```bash
node app.js
```

> ⚠️ Requiere **Node.js v20.12.0 o superior** (por compatibilidad con `inquirer` v13).

---

## 🧭 Funcionalidades

Al ejecutar el programa, se mostrará un menú interactivo con las siguientes opciones:

```
 GESTOR DE TAREAS

? ¿Qué deseas hacer?
❯ Agregar tarea
  Ver tareas
  Completar tarea
  Eliminar tarea
  Salir
```

### ➕ Agregar tarea
Ingresa el nombre de una nueva tarea. No puede estar vacío.

### 📄 Ver tareas
Lista todas las tareas con su estado actual:
- 🟡 **Pendiente** — aún no completada
- 🟢 **Completada** — marcada como lista

### ✅ Completar tarea
Selecciona una tarea de la lista para marcarla como completada.

### 🗑️ Eliminar tarea
Selecciona una tarea para eliminarla permanentemente.

### 🚪 Salir
Cierra el programa.

---

## 📌 Notas

- Las tareas se almacenan **en memoria**, por lo que se perderán al cerrar el programa.
- El proyecto usa **ES Modules** (`"type": "module"` en `package.json`), así que los imports usan sintaxis `import/export`.

---

## 👩‍💻 Autora

Desarrollado como proyecto de práctica con Node.js y manejo de paquetes npm.
Docente: Sabina Romero
Marzo 2026