# API de menús — Servicio de catering

Proyecto semanal semana 10 (`bc-expressjs`). Uploads con Multer + Cloudinary y emails transaccionales con Nodemailer + Ethereal.

Aprendiz: Julio David Parada L. · Ficha: 3228973B

## Dominio

**Servicio de catering** — recurso principal `Menu`.

## Configuración

```bash
cp .env.example .env
# Completar CLOUDINARY_* y MONGODB_URI
pnpm install
pnpm dev
```

En `development` los correos se envían con Ethereal; la URL de vista previa se imprime en consola.

## Endpoints

| Método | Ruta | Auth | Descripción |
|--------|------|------|-------------|
| POST | `/api/v1/auth/register` | no | Registro + email de bienvenida |
| POST | `/api/v1/auth/login` | no | Login JWT |
| POST | `/api/v1/auth/forgot-password` | no | Token de reset por email |
| POST | `/api/v1/auth/reset-password` | no | Nueva contraseña con token |
| GET | `/api/v1/users/me` | Bearer | Perfil |
| PUT | `/api/v1/users/me/avatar` | Bearer | Avatar JPEG/PNG/WebP ≤ 5 MB |
| GET | `/api/v1/menus` | Bearer | Listar menús del usuario |
| POST | `/api/v1/menus` | Bearer | Crear menú (campo `image` opcional) + email de notificación |
| GET | `/api/v1/menus/:id` | no | Obtener menú |
| PUT | `/api/v1/menus/:id` | Bearer | Actualizar menú (dueño) |
| PUT | `/api/v1/menus/:id/image` | Bearer | Imagen del menú; borra `public_id` anterior |
| DELETE | `/api/v1/menus/:id` | Bearer | Eliminar menú e imagen |
| GET | `/health` | no | Health check |

Ejemplo de upload:

```bash
curl -X PUT http://localhost:3000/api/v1/menus/MENUID/image \
  -H "Authorization: Bearer TOKEN" \
  -F "image=@ceviche.png"
```
