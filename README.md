# Autenticación Social con GitHub: Next.js + Strapi

Sistema completo de autenticación OAuth con GitHub usando Next.js 16 y Strapi 5.

## 🎥 Video Demostración

[Ver video de demostración](./Grabación%20de%20pantalla%202026-01-21%20a%20las%2017.46.25.mov)

## Características

✅ **Autenticación OAuth 2.0** con GitHub  
✅ **Frontend moderno** con Next.js 16 App Router y TypeScript  
✅ **Backend headless** con Strapi 5  
✅ **Seguridad robusta** con cookies HttpOnly y JWT  
✅ **Middleware de protección** de rutas privadas  
✅ **Diseño extensible** para múltiples proveedores OAuth  
✅ **Estilos modernos** con Tailwind CSS  

## Instalación

### Prerrequisitos

- Node.js 18 o superior
- npm o yarn
- Cuenta de GitHub

### 1. Clonar el repositorio

```bash
git clone https://github.com/XiscoRossello/social-strapi.git
cd social-strapi
```

### 2. Instalar dependencias

**Backend:**
```bash
cd backend
npm install
```

**Frontend:**
```bash
cd frontend
npm install
```

### 3. Configurar variables de entorno

Crear archivo `frontend/.env.local`:
```env
NEXT_PUBLIC_BACKEND_URL=http://localhost:1337
HOST=localhost
```

### 4. Configurar GitHub OAuth App

1. Ve a [GitHub Developer Settings](https://github.com/settings/developers)
2. Crea una nueva OAuth App:
   - **Application name**: Social Strapi
   - **Homepage URL**: `http://localhost:3000`
   - **Authorization callback URL**: `http://localhost:1337/api/connect/github/callback`
3. Guarda el **Client ID** y **Client Secret**

### 5. Configurar Strapi

1. Inicia el backend:
```bash
cd backend
npm run develop
```

2. Crea tu cuenta admin en: `http://localhost:1337/admin`
3. Ve a **Settings → Users & Permissions → Providers**
4. Habilita **GitHub** y configura:
   - **Client ID**: (de GitHub OAuth App)
   - **Client Secret**: (de GitHub OAuth App)
   - **Redirect URL**: `http://localhost:3000/connect/github/redirect`

### 6. Iniciar la aplicación

**Backend** (puerto 1337):
```bash
cd backend
npm run develop
```

**Frontend** (puerto 3000):
```bash
cd frontend
npm run dev
```

Accede a: `http://localhost:3000`

## Uso

### Iniciar con scripts auxiliares

El proyecto incluye scripts para facilitar el inicio:

```bash
# Iniciar backend
./start-backend.sh

# Iniciar frontend
./start-frontend.sh
```

### Flujo de autenticación

1. El usuario hace clic en "Sign in with GitHub"
2. Se redirige a Strapi: `http://localhost:1337/api/connect/github`
3. Strapi redirige a GitHub para autorización
4. GitHub autentica y devuelve código a Strapi
5. Strapi intercambia código por access token
6. Strapi redirige al frontend con el token
7. Route Handler obtiene JWT de Strapi
8. JWT se almacena en cookie HttpOnly segura
9. Usuario accede al Dashboard protegido

### Logout

El botón de logout usa Server Actions para eliminar la cookie de forma segura en el servidor.

## Arquitectura

```
┌─────────────────┐     ┌─────────────────┐     ┌─────────────────┐
│                 │     │                 │     │                 │
│   Next.js App   │────▶│  Strapi Backend │────▶│  GitHub OAuth   │
│   (Puerto 3000) │     │  (Puerto 1337)  │     │                 │
│                 │◀────│                 │◀────│                 │
└─────────────────┘     └─────────────────┘     └─────────────────┘
```

### Estructura del proyecto

```
social-strapi/
├── frontend/              # Aplicación Next.js
│   ├── src/
│   │   ├── app/
│   │   │   ├── page.tsx              # Página de login
│   │   │   ├── dashboard/page.tsx    # Dashboard protegido
│   │   │   └── connect/[provider]/redirect/route.ts
│   │   ├── components/
│   │   │   └── LogoutButton.tsx
│   │   ├── services/
│   │   │   └── user-me-loader.ts
│   │   └── middleware.ts             # Protección de rutas
│   └── .env.local
├── backend/               # Aplicación Strapi
├── start-backend.sh      # Script para iniciar backend
└── start-frontend.sh     # Script para iniciar frontend
```

---

## Detalles Técnicos

### OAuth 2.0

El proyecto implementa el flujo OAuth 2.0 Authorization Code con GitHub como proveedor de identidad.

### OAuth 2.0

El proyecto implementa el flujo OAuth 2.0 Authorization Code con GitHub como proveedor de identidad.

**Componentes clave:**

- **Resource Owner**: El usuario
- **Client**: Nuestra aplicación Next.js
- **Authorization Server**: GitHub
- **Resource Server**: API de GitHub

### Seguridad

- **Cookies HttpOnly**: No accesibles desde JavaScript, previenen ataques XSS
- **JWT**: Token firmado para autenticación stateless
- **Middleware**: Protección de rutas en cada request
- **HTTPS en producción**: Cookies seguras solo sobre conexión cifrada

### Extensibilidad

El diseño con segmento dinámico `[provider]` permite añadir más proveedores OAuth fácilmente:
- Google: `/connect/google/redirect`
- Discord: `/connect/discord/redirect`
- Twitter: `/connect/twitter/redirect`

## Recursos

- [Documentación de Strapi](https://docs.strapi.io)
- [Next.js App Router](https://nextjs.org/docs)
- [GitHub OAuth Apps](https://docs.github.com/en/developers/apps/building-oauth-apps)

## Licencia

MIT
