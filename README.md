# Clínica Virgen Guadalupe - Sistema de Gestión de Citas

Sistema web para la gestión de citas médicas, pacientes y doctoras. Desarrollado con SvelteKit, Vite y Firebase.

##  Descripción del Proyecto

Una aplicación moderna para:
- **Pacientes**: Agendar citas, ver historial, gestionar perfil
- **Doctoras**: Gestionar citas, ver pacientes, registrar información
- **Admin**: Gestionar usuarios, doctoras y datos del sistema

##  Tecnologías Utilizadas

- **Frontend**: SvelteKit + Svelte 5
- **Build Tool**: Vite
- **Backend/Base de Datos**: Firebase (Firestore, Authentication)
- **Styling**: CSS moderno
- **Linting**: ESLint + Prettier
- **Node.js**: v18 o superior

##  Requisitos Previos

Antes de comenzar, asegúrate de tener instalados:

- **Node.js** (v18 o superior) - [Descargar](https://nodejs.org/)
- **npm** (incluido con Node.js)
- **Git** para clonar el repositorio

##  Instalación y Configuración

### Paso 1: Clonar el repositorio

```bash
git clone <URL_DEL_REPOSITORIO>
cd clinica-virgen-guadalupe
```

### Paso 2: Instalar dependencias

```bash
npm install
```

### Paso 3: Configurar Firebase

Este proyecto usa Firebase para autenticación y base de datos. Necesitas configurar tu archivo de credenciales:

1. **Crear archivo de configuración**: 
   - Crea un archivo .env.local en la raíz del proyecto
   - Solicita al administrador las credenciales de Firebase

2. **Variables de entorno necesarias** (.env.local):
```
VITE_FIREBASE_API_KEY=tu_api_key
VITE_FIREBASE_AUTH_DOMAIN=tu_auth_domain
VITE_FIREBASE_PROJECT_ID=tu_project_id
VITE_FIREBASE_STORAGE_BUCKET=tu_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=tu_sender_id
VITE_FIREBASE_APP_ID=tu_app_id
```

>  **IMPORTANTE**: No commitees el archivo .env.local - está en .gitignore

### Paso 4: Verificar la instalación

```bash
npm run check
```

##  Desarrollo

### Iniciar servidor de desarrollo

```bash
npm run dev
```

El servidor estará disponible en http://localhost:5173

Para abrir automáticamente en el navegador:
```bash
npm run dev -- --open
```

### Comandos disponibles

```bash
# Desarrollo (hot reload)
npm run dev

# Compilar para producción
npm run build

# Preview de producción
npm run preview

# Verificar tipos y sintaxis
npm run check

# Watch de cambios (verificación continua)
npm run check:watch

# Formatear código
npm run format

# Lint del código
npm run lint
```

##  Estructura del Proyecto

```
src/
 lib/
    assets/           # Recursos estáticos
    components/       # Componentes reutilizables (Button, Input, Modal, etc)
    constants/        # Constantes (horarios, servicios)
    firebase/         # Configuración de Firebase
    models/           # Modelos de datos (Cita, Doctora, Paciente)
    repositories/     # Acceso a datos (CitaRepository, etc)
    services/         # Lógica de negocio (AuthService, CitaService, etc)
    stores/           # Stores de Svelte (auth store, etc)
    styles/           # Estilos globales CSS
    utils/            # Utilidades (formatters, validators)
 routes/               # Rutas de la aplicación
    paciente/         # Vistas del paciente
    doctora/          # Vistas de la doctora
    login/            # Página de login
    registro/         # Página de registro
 app.html              # HTML principal
```

##  Autenticación

El proyecto usa Firebase Authentication. Los usuarios se dividen en:

- **Pacientes**: Pueden agendar citas y ver su historial
- **Doctoras**: Pueden gestionar sus citas y pacientes
- **Admin**: Acceso completo al sistema

##  Documentación Adicional

- ARQUITECTURA.md - Arquitectura técnica del proyecto
- FIRESTORE_SCHEMA.md - Esquema de la base de datos Firestore
- FIRESTORE_RULES.txt - Reglas de seguridad de Firestore

##  Contribución

Pasos para contribuir:

1. Crea una rama para tu feature: git checkout -b feature/mi-feature
2. Haz commit de tus cambios: git commit -m 'Add: descripción del cambio'
3. Push a la rama: git push origin feature/mi-feature
4. Abre un Pull Request

##  Notas Importantes

- **No commitees el archivo .env.local** - Contiene credenciales sensibles
- **Node modules** no están versionados (
ode_modules/ en .gitignore)
- **Siempre corre 
pm install** después de clonar o hacer pull de cambios
- **Verifica el código** con 
pm run lint antes de hacer commit

##  Troubleshooting

### "Module not found" o errores de dependencias
```bash
rm -r node_modules package-lock.json
npm install
```

### Puerto 5173 en uso
```bash
npm run dev -- --host 0.0.0.0 --port 3000
```

### Problemas con Firebase
- Verifica que el archivo .env.local exista y tenga las credenciales correctas
- Confirma que el proyecto Firebase está activo y accesible
- Revisa la consola del navegador para más detalles

##  Contacto

Para preguntas o problemas, contacta al equipo de desarrollo.

---

**Última actualización**: Diciembre 2025