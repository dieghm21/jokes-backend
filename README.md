# API REST de Chistes y Operaciones Matemáticas

API REST desarrollada con Node.js, Express y TypeScript para gestionar chistes de diferentes fuentes y realizar operaciones matemáticas.

## 🚀 Características

- **Gestión de Chistes**: CRUD completo para chistes almacenados en PostgreSQL
- **Integración con APIs externas**: Chuck Norris Jokes y Dad Jokes
- **Operaciones Matemáticas**: Cálculo de MCM y operaciones básicas
- **Documentación Swagger**: API completamente documentada
- **TypeScript**: Código tipado y seguro
- **Pruebas Unitarias**: Cobertura de tests con Jest
- **Base de Datos**: PostgreSQL para persistencia de datos

## 📋 Requisitos Previos

- Node.js >= 18.x
- PostgreSQL >= 13.x
- npm o yarn

## 🔧 Instalación

1. **Clonar el repositorio**
```bash
git clone <tu-repositorio>
cd jokes-backend
```

2. **Instalar dependencias**
```bash
npm install
```

3. **Configurar variables de entorno**

Copiar el archivo `.env.example` a `.env` y configurar las variables:

```bash
cp .env.example .env
```

Editar `.env` con tus configuraciones:

```env
PORT=3000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=jokes_db
DB_USER=postgres
DB_PASSWORD=postgres
NODE_ENV=development
```

4. **Crear la base de datos**

```bash
# Acceder a PostgreSQL
psql -U postgres

# Crear la base de datos
CREATE DATABASE jokes_db;

# Salir de psql
\q
```

5. **Ejecutar migraciones**

```bash
npm run migrate
```

## 🏃 Ejecución

### Modo desarrollo
```bash
npm run dev
```

### Modo producción
```bash
npm run build
npm start
```

El servidor estará corriendo en `http://localhost:3000`

## 📚 Documentación de la API

Una vez el servidor esté corriendo, acceder a la documentación Swagger en:

```
http://localhost:3000/api-docs
```

## 🔌 Endpoints

### Chistes

#### GET /jokes/paired
Obtiene chistes emparejados de Chuck Norris y Dad Jokes consultando ambas APIs en paralelo.

**Query Parameters:**
- `count` (opcional): Número de pares a obtener (1-10, por defecto 5)

**Ejemplo:**
```bash
curl http://localhost:3000/jokes/paired
curl http://localhost:3000/jokes/paired?count=3
```

**Respuesta exitosa (200):**
```json
{
  "total": 5,
  "jokes": [
    {
      "chuck": "Chuck Norris counted to infinity. Twice.",
      "dad": "Why did the math book look sad? Because it had too many problems.",
      "combinado": "Chuck Norris counted to infinity. Also, it had too many problems."
    }
  ]
}
```

#### GET /jokes
Obtiene un chiste aleatorio de la base de datos.

**Respuesta exitosa (200):**
```json
{
  "joke": "¿Por qué los programadores prefieren el modo oscuro?",
  "source": "database",
  "id": 1
}
```

#### GET /jokes/:type
Obtiene un chiste de una fuente específica.

**Parámetros:**
- `type`: "Chuck" o "Dad"

**Ejemplo:**
```bash
curl http://localhost:3000/jokes/Chuck
curl http://localhost:3000/jokes/Dad
```

**Respuesta exitosa (200):**
```json
{
  "joke": "Chuck Norris can divide by zero.",
  "source": "Chuck Norris API"
}
```

#### POST /jokes
Crea un nuevo chiste en la base de datos.

**Body:**
```json
{
  "text": "¿Por qué los programadores prefieren el modo oscuro? Porque la luz atrae bugs.",
  "source": "custom"
}
```

**Respuesta exitosa (201):**
```json
{
  "message": "Chiste creado exitosamente",
  "joke": {
    "id": 1,
    "text": "¿Por qué los programadores prefieren el modo oscuro?",
    "source": "custom",
    "created_at": "2025-12-19T10:00:00Z",
    "updated_at": "2025-12-19T10:00:00Z"
  }
}
```

#### PUT /jokes/:number
Actualiza un chiste existente.

**Parámetros:**
- `number`: ID del chiste

**Body:**
```json
{
  "text": "Nuevo texto del chiste"
}
```

**Respuesta exitosa (200):**
```json
{
  "message": "Chiste actualizado exitosamente",
  "joke": {
    "id": 1,
    "text": "Nuevo texto del chiste",
    "updated_at": "2025-12-19T11:00:00Z"
  }
}
```

#### DELETE /jokes/:number
Elimina un chiste.

**Parámetros:**
- `number`: ID del chiste

**Respuesta exitosa (200):**
```json
{
  "message": "Chiste eliminado exitosamente",
  "id": 1
}
```

### Matemáticas

#### GET /math/lcm?numbers=12,18,24
Calcula el mínimo común múltiplo de una lista de números.

**Query Parameters:**
- `numbers`: Lista de números enteros separados por comas

**Ejemplo:**
```bash
curl http://localhost:3000/math/lcm?numbers=12,18,24
```

**Respuesta exitosa (200):**
```json
{
  "numbers": [12, 18, 24],
  "lcm": 72
}
```

#### GET /math/increment?number=42
Incrementa un número en 1.

**Query Parameters:**
- `number`: Número entero

**Ejemplo:**
```bash
curl http://localhost:3000/math/increment?number=42
```

**Respuesta exitosa (200):**
```json
{
  "original": 42,
  "result": 43
}
```

## 🧪 Pruebas

### Ejecutar todas las pruebas
```bash
npm test
```

### Ejecutar pruebas en modo watch
```bash
npm run test:watch
```

### Ver cobertura de código
```bash
npm test
# Los reportes se generan en la carpeta /coverage
```

## 📁 Estructura del Proyecto

```
jokes-backend/
├── src/
│   ├── controllers/         # Controladores de rutas
│   │   ├── __tests__/      # Tests de controladores
│   │   ├── joke.controller.ts
│   │   └── math.controller.ts
│   ├── database/           # Configuración de BD
│   │   ├── migrations/     # Migraciones de BD
│   │   └── connection.ts
│   ├── models/             # Modelos de datos
│   │   └── joke.model.ts
│   ├── routes/             # Definición de rutas
│   │   ├── joke.routes.ts
│   │   └── math.routes.ts
│   ├── services/           # Lógica de negocio
│   │   ├── joke.service.ts
│   │   └── external-jokes.service.ts
│   ├── __tests__/          # Tests de integración
│   │   └── integration/
│   └── index.ts            # Punto de entrada
├── swagger.yaml            # Documentación OpenAPI
├── package.json
├── tsconfig.json
├── jest.config.js
├── .env.example
├── .gitignore
└── README.md
```

## 🛠️ Tecnologías Utilizadas

- **Node.js**: Runtime de JavaScript
- **Express**: Framework web
- **TypeScript**: Superset de JavaScript con tipado
- **PostgreSQL**: Base de datos relacional
- **pg**: Cliente de PostgreSQL para Node.js
- **Axios**: Cliente HTTP para consumir APIs externas
- **Jest**: Framework de testing
- **Swagger UI**: Documentación interactiva de la API
- **dotenv**: Gestión de variables de entorno

## 🌐 APIs Externas

- [Chuck Norris API](https://api.chucknorris.io/): Chistes de Chuck Norris
- [Dad Jokes API](https://icanhazdadjoke.com/api): Chistes de papá

## 📝 Ejemplos de Uso con cURL

```bash
# Obtener chistes emparejados (5 pares por defecto)
curl http://localhost:3000/jokes/paired

# Obtener 3 chistes emparejados
curl http://localhost:3000/jokes/paired?count=3

# Obtener chiste aleatorio de la BD
curl http://localhost:3000/jokes

# Obtener chiste de Chuck Norris
curl http://localhost:3000/jokes/Chuck

# Obtener chiste de Dad
curl http://localhost:3000/jokes/Dad

# Crear un chiste
curl -X POST http://localhost:3000/jokes \
  -H "Content-Type: application/json" \
  -d '{"text": "Mi chiste personalizado", "source": "custom"}'

# Actualizar un chiste
curl -X PUT http://localhost:3000/jokes/1 \
  -H "Content-Type: application/json" \
  -d '{"text": "Chiste actualizado"}'

# Eliminar un chiste
curl -X DELETE http://localhost:3000/jokes/1

# Calcular MCM
curl http://localhost:3000/math/lcm?numbers=12,18,24

# Incrementar número
curl http://localhost:3000/math/increment?number=42
```

## 🐳 Docker (Opcional)

Si prefieres usar Docker:

```dockerfile
# Dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]
```

```yaml
# docker-compose.yml
version: '3.8'

services:
  postgres:
    image: postgres:15-alpine
    environment:
      POSTGRES_DB: jokes_db
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: postgres
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data

  api:
    build: .
    ports:
      - "3000:3000"
    environment:
      DB_HOST: postgres
      DB_PORT: 5432
      DB_NAME: jokes_db
      DB_USER: postgres
      DB_PASSWORD: postgres
    depends_on:
      - postgres

volumes:
  postgres_data:
```