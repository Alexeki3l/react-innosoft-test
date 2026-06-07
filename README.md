# Executive Suite - Sistema de Gestión Empresarial.

Aplicación web moderna de gestión empresarial construida con **React 17**, **Material UI v5** y **React Router v5**.

## 📋 Descripción General

Executive Suite es una plataforma profesional de gestión de clientes que implementa:

- **Autenticación segura** con token JWT
- **Dashboard ejecutivo** con estadísticas en tiempo real
- **Gestión completa de clientes** (CRUD)
- **Interfaz responsiva** siguiendo Material Design de Google
- **Navegación intuitiva** con AppBar y Drawer
- **Notificaciones del sistema** con Snackbar

---

## 🛠️ Requisitos Previos

- **Node.js** v14+ ([Descargar](https://nodejs.org/))
- **npm** v6+ (incluido con Node.js)
- **Git** para control de versiones

---

## 📦 Instalación

### 1. Clonar el repositorio

```powershell
git clone https://github.com/Alexeki3l/react-innosoft-test.git
cd innovasoft-test-front
```

### 2. Instalar dependencias

```powershell
npm install
```

### 3. Configurar variables de entorno

Crea un archivo `.env` en la raíz del proyecto:

```env
REACT_APP_BACKEND_URL=https://pruebareactjs.test-class.com/Api
```

> **Nota**: Todas las variables deben comenzar con `REACT_APP_` para estar disponibles en el cliente (limitación de Create React App).

### 4. Iniciar servidor de desarrollo

```powershell
npm start
```

La aplicación se abrirá automáticamente en `http://localhost:3000`

---

## 🎯 Características Principales

### ✅ Autenticación

- Formulario de login con validación
- Registro de nuevos usuarios
- Persistencia de sesión en localStorage
- Protección de rutas privadas
- Cerrar sesión con confirmación

### ✅ Dashboard

- Estadísticas de clientes (total, activos, inactivos, por ciudad)
- Gráficos de distribución geográfica
- Tabla de clientes recientes
- Información visual con iconos Material Design

### ✅ Gestión de Clientes

- **Consulta**: Búsqueda y filtrado avanzado
- **Crear**: Formulario con validación de datos
- **Editar**: Modificación de registros existentes
- **Eliminar**: Con diálogo de confirmación
- **Foto de perfil**: Carga y vista previa de imágenes

### ✅ Diseño Profesional

- Material Design 3 principles
- Paleta de colores corporativa (Azul #1C3557 + Dorado #C9A84C)
- Tipografía jerárquica
- Espaciado y elevación consistentes
- Totalmente responsivo (mobile, tablet, desktop)

---

## 📁 Estructura del Proyecto

```
src/
├── context/
│   └── AppContext.js              # Estado global (usuario, clientes, snackbars)
├── pages/
│   ├── Login.js                   # Página de autenticación
│   ├── Register.js                # Registro de usuarios
│   ├── Home.js                    # Dashboard ejecutivo
│   ├── ConsultaClientes.js        # Listado y búsqueda de clientes
│   ├── MantenimientoClientes.js   # Crear/editar clientes
│   └── NotFound.js                # Página 404
├── components/
│   ├── Shell.js                   # Layout principal (AppBar + Drawer)
│   └── GlobalSnackbar.js          # Sistema de notificaciones
├── services/
│   └── api.js                     # Cliente HTTP (axios)
├── App.js                         # Router y configuración
├── index.js                       # Punto de entrada (ThemeProvider)
├── theme.js                       # Configuración Material UI
└── index.css                      # Estilos globales

public/
├── index.html                     # Template HTML
├── manifest.json                  # PWA manifest
└── robots.txt                     # SEO

.env                               # Variables de entorno
package.json                       # Dependencias y scripts
```

---

## 🚀 Flujo de Enrutamiento

```
/                          ┐
  ├─► /login              │ Público
  │                       │
  └─► /register           ┘

/app/                      ┐
  ├─► /app/inicio        │ Privado (requiere autenticación)
  │                      │
  ├─► /app/clientes      │
  │                      │
  ├─► /app/clientes/nuevo
  │                      │
  └─► /app/clientes/editar/:id
                         ┘

404                       (Cualquier otra ruta)
```

**Protección**: Las rutas bajo `/app/*` redirigen a `/login` si no hay usuario autenticado.

---

## 🔐 Autenticación

### Flujo de Login

1. Usuario ingresa credenciales
2. Sistema valida campos obligatorios
3. Petición POST a backend
4. Si es exitosa:
   - Token se guarda en `localStorage`
   - Usuario se carga en `AppContext`
   - Redirección a `/app/inicio`
5. Si falla: Mostrar error via Snackbar

### Credenciales de Demo

Para pruebas locales (si el backend está configurado):

```
Usuario: admin@executive.com
Contraseña: 123456
```

> **Nota**: Las credenciales exactas dependen de tu backend.

---

## 🎨 Tema Material Design

El tema se configura centralmente en `src/theme.js`:

### Paleta de Colores

| Elemento      | Color       | Hex       |
| ------------- | ----------- | --------- |
| Primary       | Azul Marino | `#1C3557` |
| Primary Light | Azul        | `#2d5080` |
| Primary Dark  | Azul Oscuro | `#0e1f33` |
| Secondary     | Dorado      | `#C9A84C` |
| Error         | Rojo        | `#d32f2f` |
| Success       | Verde       | `#388e3c` |

### Tipografía

- **Display**: h1 - h3 (Títulos principales)
- **Headlines**: h4 - h6 (Encabezados)
- **Body**: body1, body2 (Contenido)
- **Caption**: Texto pequeño

### Espaciado

Base: **8px** - Todos los espacios son múltiplos de 8

---

## 📊 Componentes Principales

### AppContext

**Ubicación**: `src/context/AppContext.js`

Estado global disponible en toda la app:

```javascript
{
  (user, // Objeto con datos del usuario autenticado
    clientes, // Array de clientes
    snack, // Notificación activa {msg, type}
    setUser, // Setter del usuario
    setClientes, // Setter de clientes
    showSnack, // Mostrar notificación
    hideSnack); // Ocultar notificación
}
```

### GlobalSnackbar

**Ubicación**: `src/components/GlobalSnackbar.js`

Sistema de notificaciones con tipos:

- `success` (Verde) - Acciones exitosas
- `error` (Rojo) - Errores
- `info` (Azul) - Información
- `warning` (Naranja) - Advertencias

Auto-cierra después de 4 segundos.

### Shell

**Ubicación**: `src/components/Shell.js`

Layout principal que envuelve todas las páginas privadas:

- **Sidebar**: Navegación con links activos
- **AppBar**: Encabezado con usuario y logout
- **Contenido**: Area donde se renderizan páginas
- **Responsivo**: Drawer colapsable en mobile

---

## 🔌 API Integration

### Configuración

```javascript
// src/services/api.js
const BASE_URL = process.env.REACT_APP_BACKEND_URL || "";

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});
```

### Peticiones de Ejemplo

```javascript
// Login
POST /Authenticate/login
{
  "username": "admin@executive.com",
  "password": "123456"
}

// Obtener clientes
GET /clientes

// Crear cliente
POST /clientes
{
  "nombre": "John Doe",
  "email": "john@example.com",
  "telefono": "555-1234",
  "ciudad": "Madrid",
  "estado": "Activo"
}

// Actualizar cliente
PUT /clientes/:id

// Eliminar cliente
DELETE /clientes/:id
```

---

## 📝 Scripts npm

| Comando         | Descripción                                    |
| --------------- | ---------------------------------------------- |
| `npm start`     | Inicia servidor de desarrollo (puerto 3000)    |
| `npm run build` | Construye versión optimizada para producción   |
| `npm test`      | Ejecuta pruebas unitarias                      |
| `npm eject`     | Expone configuración de webpack (irreversible) |

---

## 🌐 Variables de Entorno

### Requeridas

```env
REACT_APP_BACKEND_URL=https://tu-api.com
```

### Opcionales

```env
# Puerto del servidor dev (por defecto 3000)
PORT=3000

# Modo de desarrollo
NODE_ENV=development
```

> **Importante**: Recarga el servidor después de cambiar `.env`

---

## 🐛 Solución de Problemas

### Error: "Cannot find module 'react-router-dom'"

```powershell
npm install react-router-dom@5
```

### Error: "REACT_APP_BACKEND_URL is undefined"

- Verifica que `.env` esté en la raíz del proyecto
- Confirma que la variable comienza con `REACT_APP_`
- Reinicia el servidor: `npm start`

### Login no funciona

1. Verifica que `REACT_APP_BACKEND_URL` apunta al backend correcto
2. Abre la consola del navegador (F12) y revisa errores
3. Confirma que las credenciales son correctas
4. Verifica que el backend acepta CORS

### Estilos no se aplican

- Borra carpeta `node_modules` y `package-lock.json`
- Reinstala: `npm install`
- Reconstruye el CSS: `npm start`

---

## 📚 Dependencias Principales

| Paquete               | Versión | Propósito               |
| --------------------- | ------- | ----------------------- |
| `react`               | 17.0.2  | Framework UI            |
| `react-dom`           | 17.0.2  | Renderizado DOM         |
| `react-router-dom`    | 5.3.4   | Enrutamiento            |
| `@mui/material`       | 5.0.0   | Componentes Material UI |
| `@mui/icons-material` | 5.0.0   | Iconografía             |
| `@emotion/react`      | 11.14.0 | CSS-in-JS               |
| `axios`               | 1.x     | Cliente HTTP            |
| `react-scripts`       | 5.0.1   | Build tool (CRA)        |

---

## 📱 Responsividad

Breakpoints Material UI aplicados:

| Dispositivo    | Breakpoint | Ancho           |
| -------------- | ---------- | --------------- |
| Mobile         | `xs`       | < 600px         |
| Tablet         | `sm`       | 600px - 960px   |
| Desktop        | `md`       | 960px - 1280px  |
| Desktop Grande | `lg`       | 1280px - 1920px |
| TV             | `xl`       | > 1920px        |

---

## 🔐 Seguridad

- ✅ Tokens JWT en localStorage con expiración
- ✅ Rutas privadas protegidas con PrivateRoute
- ✅ Headers Authorization automáticos
- ✅ Validación de formularios en cliente y servidor
- ✅ CORS configurado en backend

---

## 📧 Soporte y Contribuciones

Para reportar bugs o sugerencias:

1. Abre un issue en [GitHub](https://github.com/Alexeki3l/react-innosoft-test)
2. Incluye pasos para reproducir
3. Describe el comportamiento esperado

---

## 📄 Licencia

MIT License - Libre para uso comercial y personal

---

**Última actualización**: 21 de abril de 2026

**Versión**: 2.0.0

```powershell
npm start
```

Verificaciones en el navegador

- Local Storage: DevTools → Application → Local Storage → `http://localhost:3000` → buscar clave `executive_auth`. Debe contener `token` y `expiration`.
- Network: al abrir `/app/clientes/nuevo` revisa la petición `api/Intereses/Listado`. Debe apuntar a:
  `https://pruebareactjs.test-class.com/Api/api/Intereses/Listado` y en Request Headers aparecer `Authorization: Bearer <token>`.
- Si ves aún peticiones a `http://localhost:3000/app/.../api/...`, reinicia el servidor y comprueba que `src/services/api.js` contiene `process.env.REACT_APP_BACKEND_URL`.

Notas de seguridad y consideraciones

- No guardes contraseñas en `localStorage`. En este proyecto sólo se guardan `credentials` en memoria para refresh silencioso; la persistencia en `localStorage` almacena únicamente el objeto `auth` (token, userid, username, expiration).
- Para una solución más segura se recomienda implementar un flujo de refresh token en el backend y almacenar únicamente el refresh token en una cookie HttpOnly (no accesible por JavaScript). Así se reduce el riesgo en caso de XSS.
- La sincronización de `axios.defaults` garantiza visibilidad del header en herramientas de depuración, pero si prefieres minimizar el alcance del header (por ejemplo no enviarlo en llamadas a endpoints públicos), se puede manejar por petición.

Problemas comunes y cómo resolverlos

- 404 en endpoints API desde el cliente: comprobar `REACT_APP_BACKEND_URL`, reiniciar `npm start`, y revisar que no existan rutas relativas construidas manualmente en las páginas.
- CORS: si el backend rechaza la petición por CORS, revisa la configuración del servidor (Access-Control-Allow-Origin) y las cabeceras permitidas.
- Token expirado: si `executive_auth.expiration` es pasada, la app eliminará la entrada y te pedirá login. Considera implementar refresh token para mejorar UX.

Siguientes mejoras sugeridas

- Implementar refresh-token seguro (backend + almacenamiento del refresh token en cookie HttpOnly).
- Manejar un indicador global que retrase peticiones hasta que `auth` haya sido restaurado (por si alguna petición arranca exactamente en el primer render fuera del control de React).
- Evitar mutar `axios.defaults` si prefieres control más fino: en su lugar, usar interceptores para añadir `Authorization` por petición.

Si quieres, puedo:

- Añadir un `.env.example` al repositorio con la variable `REACT_APP_BACKEND_URL` ya colocada.
- Cambiar todas las llamadas de login/otras páginas para usar rutas relativas consistentes (p. ej. `api.post('/api/Authenticate/login', ...)`) y así garantizar coherencia.
- Implementar la eliminación del header `Authorization` en la llamada de re-login por seguridad.

---

Archivo con cambios: `README.md`

# Getting Started with Create React App

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
