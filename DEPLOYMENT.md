# Instrucciones de Despliegue

## Despliegue Local

### Con Node.js y PostgreSQL instalados

1. Instalar dependencias:
```bash
npm install
```

2. Configurar base de datos PostgreSQL y crear archivo `.env`

3. Ejecutar migraciones:
```bash
npm run migrate
```

4. Iniciar servidor:
```bash
npm run dev  # modo desarrollo
# o
npm run build && npm start  # modo producción
```

## Despliegue con Docker

### Requisitos
- Docker
- Docker Compose

### Pasos

1. Construir y levantar los contenedores:
```bash
docker-compose up -d
```

2. Ejecutar migraciones (primera vez):
```bash
docker exec jokes_api npm run migrate
```

3. Verificar que los servicios estén corriendo:
```bash
docker-compose ps
```

4. Ver logs:
```bash
docker-compose logs -f api
```

5. Detener servicios:
```bash
docker-compose down
```

6. Eliminar todo (incluidos volúmenes):
```bash
docker-compose down -v
```

## Despliegue en Cloud (Railway/Render/Heroku)

### Railway

1. Crear cuenta en [Railway](https://railway.app)

2. Instalar Railway CLI:
```bash
npm install -g @railway/cli
```

3. Login:
```bash
railway login
```

4. Inicializar proyecto:
```bash
railway init
```

5. Agregar PostgreSQL:
```bash
railway add postgresql
```

6. Desplegar:
```bash
railway up
```

7. Configurar variables de entorno desde el dashboard de Railway

### Render

1. Crear cuenta en [Render](https://render.com)

2. Conectar repositorio de GitHub

3. Crear nueva Web Service

4. Configurar:
   - Build Command: `npm install && npm run build && npm run migrate`
   - Start Command: `npm start`
   - Add PostgreSQL database

5. Configurar variables de entorno

### Heroku

1. Instalar Heroku CLI:
```bash
brew install heroku/brew/heroku  # macOS
```

2. Login:
```bash
heroku login
```

3. Crear app:
```bash
heroku create jokes-api-app
```

4. Agregar PostgreSQL:
```bash
heroku addons:create heroku-postgresql:hobby-dev
```

5. Configurar variables de entorno:
```bash
heroku config:set NODE_ENV=production
```

6. Desplegar:
```bash
git push heroku main
```

7. Ejecutar migraciones:
```bash
heroku run npm run migrate
```

8. Ver logs:
```bash
heroku logs --tail
```

## Verificación Post-Despliegue

1. Probar endpoint de salud:
```bash
curl https://tu-app.com/
```

2. Acceder a documentación:
```
https://tu-app.com/api-docs
```

3. Probar endpoint de ejemplo:
```bash
curl https://tu-app.com/jokes/Chuck
```

## Monitoreo

- Configurar logs centralizados (Datadog, LogRocket, Sentry)
- Configurar alertas de uptime
- Monitorear uso de base de datos
- Revisar logs regularmente

## Seguridad en Producción

- Usar HTTPS
- Configurar CORS apropiadamente
- Usar variables de entorno para secretos
- Implementar rate limiting
- Mantener dependencias actualizadas
- Revisar logs de seguridad
