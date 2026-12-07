# NODE-FPI

API REST para consultar y administrar productos. Está desarrollada con Node.js y Express, utiliza Firebase Firestore como base de datos y JWT para proteger algunas rutas.

## Requisitos

- Node.js y npm
- Un proyecto de Firebase con Firestore habilitado

## Instalación

Clona el repositorio y ejecuta estos comandos desde la carpeta del proyecto:

```bash
npm install
```

## Configuración

Crea un archivo `.env` en la raíz del proyecto con la configuración de Firebase y la clave secreta para JWT:

```env
apiKey=tu_api_key
authDomain=tu_auth_domain
storageBucket=tu_storage_bucket
appId=tu_app_id
JWT_SECRET_KEY=una_clave_secreta
```

El identificador del proyecto de Firebase está definido en `src/data/data.js`. Asegúrate de configurar las credenciales de tu propio proyecto antes de ejecutar la API. No publiques credenciales ni claves secretas en GitHub.

## Ejecución

Iniciar el servidor:

```bash
npm start
```

Iniciar en modo desarrollo con recarga automática:

```bash
npm run dev
```

El servidor escucha en `http://localhost:3000`.

## Rutas principales

| Método | Ruta | Descripción | Autenticación |
| --- | --- | --- | --- |
| `POST` | `/auth/login` | Inicia sesión y devuelve un token JWT. | No |
| `GET` | `/api/products` | Devuelve todos los productos. | No |
| `GET` | `/api/products?category=valor` | Filtra productos por categoría. | No |
| `GET` | `/api/products/:id` | Devuelve un producto por su ID. | Sí |
| `POST` | `/api/products/create` | Crea un producto usando el JSON del cuerpo de la solicitud. | Sí |
| `DELETE` | `/api/products/:id` | Elimina un producto por su ID. | Sí |

Para acceder a una ruta protegida, envía el token obtenido en el inicio de sesión en el encabezado:

```http
Authorization: Bearer <token>
```

El token JWT tiene una duración de una hora. La autenticación de inicio de sesión actual usa credenciales de demostración definidas en el código; reemplázala por una validación segura antes de usar el proyecto en producción.

## Tecnologías

- Node.js
- Express
- Firebase Firestore
- JSON Web Token (JWT)
- dotenv
- Nodemon (desarrollo)
