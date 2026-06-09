# Proyecto de Autenticación — Backend Django + Frontend HTML/CSS/JS

## Descripción

Sistema de autenticación con registro de usuarios, inicio de sesión, verificación MFA y recuperación de contraseña. Implementa un backend en Django REST Framework y un frontend en HTML/CSS/JS vanilla.

## Funcionalidades

- **Registro de usuario** — `POST /api/auth/register/`
- **Inicio de sesión** — `POST /api/auth/login/`
- **Verificación MFA** — `POST /api/auth/verify-mfa/`
- **Solicitud de código de recuperación** — `POST /api/auth/request-code/`
- **Cambio de contraseña** — `POST /api/auth/change-password/`

## Estructura del proyecto

```
backendepe3/
├── auth2/                          # Backend Django
│   ├── OAuth2/
│   │   ├── views.py                # Vistas de la API
│   │   ├── serializers.py          # Serializadores
│   │   ├── urls.py                 # Rutas de la API
│   │   ├── models.py               # Modelos AppUser y MFAChallenge
│   │   └── services/
│   │       ├── mfa_service.py      # Generación y verificación de códigos
│   │       └── email_service.py    # Envío de correos
│   ├── oauth2_project/
│   │   └── settings.py             # Configuración Django
│   └── manage.py                   # CLI de Django
├── loginBasic/                     # Frontend
│   ├── index.html                  # Página de inicio de sesión
│   ├── pages/
│   │   ├── register.html           # Registro de usuario
│   │   ├── request-code.html       # Solicitar código de recuperación
│   │   ├── change-password.html    # Cambiar contraseña
│   │   └── home.html               # Página principal post-login
│   └── asset/
│       ├── css/styles.css          # Estilos
│       └── js/
│           ├── login.js
│           ├── register.js
│           ├── request-code.js
│           └── change-password.js
└── README_EPE2.md                  # Documentación
```

## Endpoints de la API

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| POST | `/api/auth/register/` | Registra un nuevo usuario |
| POST | `/api/auth/login/` | Inicia sesión |
| POST | `/api/auth/verify-mfa/` | Verifica código MFA |
| POST | `/api/auth/request-code/` | Solicita código de recuperación |
| POST | `/api/auth/change-password/` | Cambia la contraseña con el código |

## Uso del frontend

1. Abrir `loginBasic/index.html` con Live Server (puerto recomendado: 5500)
2. Registrarse en `pages/register.html`
3. Iniciar sesión desde `index.html`
4. Recuperar contraseña desde el enlace "¿Olvidaste tu contraseña?"

## Consideraciones

- El backend espera ejecutarse en `http://localhost:8000`
- El frontend está configurado para conectarse a `http://localhost:8000/api/auth/`
- El envío de correos se realiza vía SMTP configurado en `.env`
