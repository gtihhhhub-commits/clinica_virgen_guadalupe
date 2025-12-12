# 🚀 Guía de Configuración para Nuevos Colaboradores

## Resumen Rápido (5 minutos)

Si ya tienes Node.js instalado:

```bash
# 1. Clonar el proyecto
git clone <URL_DEL_REPOSITORIO>
cd clinica-virgen-guadalupe

# 2. Instalar dependencias
npm install

# 3. Pedir archivo .env.local al administrador
# (Copia el contenido en un archivo .env.local en la raíz)

# 4. Iniciar desarrollo
npm run dev -- --open
```

---

## Instalación Detallada

### 1️⃣ Instalar Node.js y Git

#### Windows:
- Descarga Node.js desde [nodejs.org](https://nodejs.org/) (versión LTS)
- Ejecuta el instalador y sigue los pasos
- Abre PowerShell y verifica:
  ```powershell
  node --version
  npm --version
  ```

#### macOS:
```bash
# Usando Homebrew (si lo tienes instalado)
brew install node

# O descarga desde nodejs.org
```

#### Linux (Ubuntu/Debian):
```bash
sudo apt-get update
sudo apt-get install nodejs npm
```

### 2️⃣ Clonar el Repositorio

```bash
git clone <URL_DEL_REPOSITORIO>
cd clinica-virgen-guadalupe
```

### 3️⃣ Instalar Dependencias del Proyecto

```bash
npm install
```

Este comando:
- Descarga todas las librerías necesarias (Firebase, SvelteKit, etc.)
- Las instala en la carpeta `node_modules/`
- Crea o actualiza `package-lock.json`

**⏱️ Esto puede tomar 2-5 minutos la primera vez**

### 4️⃣ Configurar Firebase (.env.local)

1. Pide al administrador el archivo `.env.local`
2. Cópialo en la **raíz del proyecto** (mismo nivel que `package.json`)
3. El archivo debe contener:
   ```
   VITE_FIREBASE_API_KEY=...
   VITE_FIREBASE_AUTH_DOMAIN=...
   VITE_FIREBASE_PROJECT_ID=...
   VITE_FIREBASE_STORAGE_BUCKET=...
   VITE_FIREBASE_MESSAGING_SENDER_ID=...
   VITE_FIREBASE_APP_ID=...
   ```

### 5️⃣ Verificar la Instalación

```bash
npm run check
```

Si todo está bien, deberías ver un mensaje sin errores.

### 6️⃣ Iniciar el Servidor de Desarrollo

```bash
npm run dev -- --open
```

El navegador debería abrirse automáticamente en `http://localhost:5173`

---

## 📱 Flujo de Trabajo Diario

### Después de clonar por primera vez:
```bash
npm install
```

### Al empezar cada día de trabajo:
```bash
git pull origin main  # Traer cambios más recientes
npm run dev -- --open # Iniciar el servidor
```

### Antes de hacer commit:
```bash
npm run lint    # Verificar código
npm run format  # Formatear automáticamente
git add .
git commit -m "Descripción clara del cambio"
git push
```

---

## 🆘 Solucionar Problemas

### Error: "Module not found"
```bash
# Borra node_modules y reinstala
rm -r node_modules package-lock.json
npm install
```

### Error: "Cannot find module 'firebase'"
- Verifica que hiciste `npm install` correctamente
- Intenta de nuevo con el comando anterior

### Puerto 5173 en uso
```bash
# Usa otro puerto
npm run dev -- --port 3000
```

### Problemas con Firebase (.env.local)
1. Verifica que el archivo existe: `ls .env.local` (macOS/Linux) o `dir .env.local` (Windows)
2. Verifica que no está vacío
3. Revisa la consola del navegador (F12) para errores de Firebase
4. Pide ayuda al administrador si las credenciales son incorrectas

### Git: "Permission denied" al hacer push
```bash
# Configura tu usuario git
git config user.name "Tu Nombre"
git config user.email "tu.email@example.com"
```

---

## 📚 Comandos Útiles

```bash
# Desarrollo con hot reload
npm run dev

# Compilar para producción
npm run build

# Ver la versión compilada
npm run preview

# Verificar tipos y errores de código
npm run check

# Formatear código automáticamente
npm run format

# Verificar problemas de linting
npm run lint
```

---

## 🔗 Enlaces Útiles

- **SvelteKit Docs**: https://kit.svelte.dev/
- **Firebase Docs**: https://firebase.google.com/docs
- **Vite**: https://vitejs.dev/

---

## ❓ Preguntas Frecuentes

**¿Cuánto espacio ocupa node_modules?**
- Aproximadamente 1-2 GB. No se sube a GitHub (está en .gitignore)

**¿Puedo usar otro editor que no sea VS Code?**
- Sí, funciona con cualquier editor (WebStorm, Sublime, etc.)

**¿Qué versión de Node necesito?**
- Mínimo v18, recomendado v20 o superior

**¿Puedo trabajar sin conexión a Internet?**
- No, necesitas Internet para Firebase. El desarrollo sin conexión será limitado.

---

## 📧 Preguntas o Problemas

Si tienes dudas, contacta al equipo o abre un issue en GitHub.

**Bienvenido al equipo! 🎉**
